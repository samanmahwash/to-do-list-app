import { motion } from 'framer-motion';
import { Calendar, Check, Copy, GripVertical, Pencil, Trash2 } from 'lucide-react';
import type { Task } from '../../types';
import { useTasks } from '../../context/TaskContext';
import { useToast } from '../../context/ToastContext';
import { PriorityBadge } from '../UI/PriorityBadge';
import { CategoryChip } from '../UI/CategoryChip';
import { formatDate, highlightMatch, isOverdue, safeHtml, cx } from '../../utils';

interface TaskCardProps {
  task: Task;
  query: string;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onSelect: (task: Task) => void;
  selected: boolean;
  isDragging?: boolean;
  dragHandleProps?: Record<string, unknown>;
}

export function TaskCard({
  task,
  query,
  onEdit,
  onDelete,
  onSelect,
  selected,
  isDragging,
  dragHandleProps,
}: TaskCardProps) {
  const { toggleComplete, duplicateTask, categories } = useTasks();
  const { notify } = useToast();
  const overdue = isOverdue(task);
  const category = categories.find((c) => c.name === task.category);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0, scale: isDragging ? 1.02 : 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      whileHover={{ y: -3 }}
      onClick={() => onSelect(task)}
      className={cx(
        'glass group relative cursor-pointer rounded-3xl p-4 sm:p-5 transition-shadow',
        selected && 'ring-2 ring-sakura-blossom/50',
        overdue && !task.completed && 'ring-1 ring-rose-300/40'
      )}
    >
      <div className="flex items-start gap-3">
        <button
          {...(dragHandleProps ?? {})}
          onClick={(e) => e.stopPropagation()}
          className="mt-1 cursor-grab text-sakura-muted/50 opacity-0 transition-opacity group-hover:opacity-100 active:cursor-grabbing"
          aria-label="Drag to reorder"
        >
          <GripVertical size={18} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleComplete(task.id);
            notify(task.completed ? 'Marked as active' : 'Task completed!', task.completed ? 'info' : 'success');
          }}
          className={cx(
            'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200',
            task.completed
              ? 'border-sakura-blossom bg-sakura-blossom text-white'
              : 'border-sakura-rose/50 hover:border-sakura-blossom hover:bg-sakura-blossom/10'
          )}
          aria-label={task.completed ? 'Mark as not completed' : 'Mark as completed'}
        >
          {task.completed && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 20 }}>
              <Check size={14} strokeWidth={3} />
            </motion.span>
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3
              className={cx(
                'font-heading text-base font-semibold leading-snug',
                task.completed && 'text-sakura-muted line-through dark:text-night-text/40'
              )}
              dangerouslySetInnerHTML={safeHtml(highlightMatch(task.title, query))}
            />
            <PriorityBadge priority={task.priority} size="sm" />
          </div>

          {task.description && (
            <p
              className={cx(
                'mt-1 line-clamp-2 text-sm text-sakura-muted dark:text-night-text/60',
                task.completed && 'line-through'
              )}
              dangerouslySetInnerHTML={safeHtml(highlightMatch(task.description, query))}
            />
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {category && (
              <CategoryChip label={category.name} color={category.color} size="sm" />
            )}
            <span
              className={cx(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium',
                overdue
                  ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300'
                  : 'bg-sakura-pink/60 text-sakura-muted dark:bg-white/5 dark:text-night-text/60'
              )}
            >
              <Calendar size={12} />
              {formatDate(task.dueDate)}
              {overdue && ' · Overdue'}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-1 opacity-0 transition-opacity group-hover:opacity-100 sm:flex-row sm:items-center">
          <button
            onClick={(e) => { e.stopPropagation(); onEdit(task); }}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-sakura-muted hover:bg-sakura-pink/70 hover:text-sakura-blossom dark:hover:bg-white/10"
            aria-label="Edit task"
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              duplicateTask(task.id);
              notify('Task duplicated', 'info');
            }}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-sakura-muted hover:bg-sakura-pink/70 hover:text-sakura-matcha dark:hover:bg-white/10"
            aria-label="Duplicate task"
          >
            <Copy size={15} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(task); }}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-sakura-muted hover:bg-rose-100 hover:text-rose-500 dark:hover:bg-rose-500/20"
            aria-label="Delete task"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
