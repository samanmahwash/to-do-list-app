import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import type { Priority, Task } from '../../types';
import { useTasks } from '../../context/TaskContext';
import { useToast } from '../../context/ToastContext';
import { Modal } from '../UI/Modal';
import { Button } from '../UI/Button';
import { Input, Textarea, Select } from '../UI/Input';
import { PRIORITY_LEVELS, PRIORITY_META } from '../../constants';
import { cx } from '../../utils';

interface FormValues {
  title: string;
  description: string;
  priority: Priority;
  category: string;
  dueDate: string;
}

interface TaskFormProps {
  open: boolean;
  onClose: () => void;
  editingTask: Task | null;
}

export function TaskForm({ open, onClose, editingTask }: TaskFormProps) {
  const { addTask, updateTask, categories } = useTasks();
  const { notify } = useToast();
  const [priority, setPriority] = useState<Priority>('medium');

  const { register, handleSubmit, reset, setValue } = useForm<FormValues>({
    defaultValues: { title: '', description: '', priority: 'medium', category: categories[0]?.name ?? '', dueDate: '' },
  });

  useEffect(() => {
    if (open) {
      if (editingTask) {
        reset({
          title: editingTask.title,
          description: editingTask.description,
          priority: editingTask.priority,
          category: editingTask.category,
          dueDate: editingTask.dueDate ?? '',
        });
        setPriority(editingTask.priority);
      } else {
        reset({ title: '', description: '', priority: 'medium', category: categories[0]?.name ?? '', dueDate: '' });
        setPriority('medium');
      }
    }
  }, [open, editingTask, reset, categories]);

  const onSubmit = (data: FormValues) => {
    const payload = {
      title: data.title.trim(),
      description: data.description.trim(),
      priority,
      category: data.category,
      dueDate: data.dueDate || null,
    };
    if (editingTask) {
      updateTask(editingTask.id, payload);
      notify('Task updated', 'success');
    } else {
      addTask(payload);
      notify('Task added — let it bloom!', 'success');
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={editingTask ? 'Edit Task' : 'New Task'} size="md">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Title"
          placeholder="What needs to bloom?"
          autoFocus
          {...register('title', { required: 'Title is required' })}
        />

        <Textarea
          label="Description"
          placeholder="Add a few details…"
          {...register('description')}
        />

        <div>
          <label className="mb-2 block text-sm font-medium">Priority</label>
          <div className="grid grid-cols-4 gap-2">
            {PRIORITY_LEVELS.map((p) => {
              const meta = PRIORITY_META[p];
              const isActive = priority === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => { setPriority(p); setValue('priority', p); }}
                  className={cx(
                    'flex flex-col items-center gap-1 rounded-2xl border-2 px-2 py-2.5 text-xs font-medium transition-all',
                    isActive ? cx(meta.bg, meta.text, 'border-current') : 'border-transparent glass-soft text-sakura-muted dark:text-night-text/60'
                  )}
                >
                  <span className={cx('h-3 w-3 rounded-full', meta.dot)} />
                  {meta.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="Category" {...register('category')}>
            {categories.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </Select>
          <Input label="Due Date" type="date" {...register('dueDate')} />
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          {editingTask ? (
            <p className="text-xs text-sakura-muted dark:text-night-text/50">
              Created {new Date(editingTask.createdAt).toLocaleDateString()}
            </p>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit">
              {editingTask ? 'Save Changes' : 'Add Task'}
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
