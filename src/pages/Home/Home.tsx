import { useRef, useState } from 'react';
import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCenter,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutGrid, ListChecks } from 'lucide-react';
import type { FilterType, SortType, Task } from '../../types';
import { useTasks } from '../../context/TaskContext';
import { useFilteredTasks } from '../../hooks/useFilteredTasks';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import { isOverdue, isToday, isUpcoming, priorityRank, cx } from '../../utils';
import { Navbar } from '../../components/Navbar/Navbar';
import { Sidebar } from '../../components/Sidebar/Sidebar';
import { Dashboard } from '../../components/Dashboard/Dashboard';
import { TaskCard } from '../../components/TaskCard/TaskCard';
import { TaskForm } from '../../components/TaskForm/TaskForm';
import { DeleteModal } from '../../components/DeleteModal/DeleteModal';
import { EmptyState } from '../../components/EmptyState/EmptyState';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { FilterTabs } from '../../components/FilterTabs/FilterTabs';
import { SortControl } from '../../components/UI/SortControl';
import { FloatingActionButton } from '../../components/UI/FloatingActionButton';

function SortableTaskCard({
  task,
  query,
  onEdit,
  onDelete,
  onSelect,
  selected,
}: {
  task: Task;
  query: string;
  onEdit: (t: Task) => void;
  onDelete: (t: Task) => void;
  onSelect: (t: Task) => void;
  selected: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  return (
    <div ref={setNodeRef} style={style}>
      <TaskCard
        task={task}
        query={query}
        onEdit={onEdit}
        onDelete={onDelete}
        onSelect={onSelect}
        selected={selected}
        isDragging={isDragging}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
    </div>
  );
}

export function Home() {
  const { tasks, reorderTasks, deleteTask } = useTasks();
  const [filter, setFilter] = useState<FilterType>('all');
  const [sort, setSort] = useState<SortType>('due-date');
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [view, setView] = useState<'dashboard' | 'list'>('dashboard');

  const searchRef = useRef<HTMLInputElement>(null);
  const { filtered } = useFilteredTasks(filter, sort, query, selectedCategory);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function openNewTask() {
    setEditingTask(null);
    setFormOpen(true);
  }
  function openEdit(task: Task) {
    setEditingTask(task);
    setFormOpen(true);
  }
  function confirmDelete() {
    if (deleteTarget) {
      deleteTask(deleteTarget.id);
      setDeleteTarget(null);
      setSelectedTask(null);
    }
  }

  useKeyboardShortcuts({
    onNewTask: openNewTask,
    onFocusSearch: () => searchRef.current?.focus(),
    onEscape: () => {
      if (formOpen) setFormOpen(false);
      else if (deleteTarget) setDeleteTarget(null);
    },
    onDeleteSelected: () => selectedTask && setDeleteTarget(selectedTask),
  });

  function handleDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const ids = filtered.map((t) => t.id);
    const oldIndex = ids.indexOf(active.id as string);
    const newIndex = ids.indexOf(over.id as string);
    if (oldIndex < 0 || newIndex < 0) return;
    const reordered = [...ids];
    const [moved] = reordered.splice(oldIndex, 1);
    reordered.splice(newIndex, 0, moved);
    reorderTasks(reordered);
  }

  const counts: Record<FilterType, number> = {
    all: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
    today: tasks.filter((t) => isToday(t) && !t.completed).length,
    upcoming: tasks.filter((t) => isUpcoming(t) && !t.completed).length,
    overdue: tasks.filter((t) => isOverdue(t)).length,
    'high-priority': tasks.filter((t) => (priorityRank(t.priority) >= 3) && !t.completed).length,
  };

  return (
    <div className="relative min-h-screen">
      <Navbar
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
        onNewTask={openNewTask}
        onSearchClick={() => searchRef.current?.focus()}
      />

      <div className="mx-auto flex max-w-7xl gap-0 px-4 sm:px-6">
        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          selectedCategory={selectedCategory}
          onSelectCategory={(c) => { setSelectedCategory(c); setView('list'); }}
        />

        <main className="min-w-0 flex-1 py-4">
          {/* View toggle */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="glass-soft flex rounded-2xl p-1">
              <button
                onClick={() => setView('dashboard')}
                className={cx(
                  'flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-medium transition-colors',
                  view === 'dashboard' ? 'bg-sakura-blossom text-white shadow-soft' : 'text-sakura-muted dark:text-night-text/60'
                )}
              >
                <LayoutGrid size={16} /> Dashboard
              </button>
              <button
                onClick={() => setView('list')}
                className={cx(
                  'flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-medium transition-colors',
                  view === 'list' ? 'bg-sakura-blossom text-white shadow-soft' : 'text-sakura-muted dark:text-night-text/60'
                )}
              >
                <ListChecks size={16} /> Tasks
              </button>
            </div>
            <div className="hidden sm:block">
              <SortControl value={sort} onChange={setSort} />
            </div>
          </div>

          {view === 'dashboard' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Dashboard tasks={tasks} />
              <div className="mt-6 flex items-center justify-between">
                <h2 className="font-heading text-lg font-semibold">Recent Activity</h2>
                <button onClick={() => setView('list')} className="text-sm font-medium text-sakura-blossom hover:underline">
                  View all tasks
                </button>
              </div>
              <div className="mt-3 space-y-3">
                {tasks.slice(0, 4).map((t) => (
                  <TaskCard
                    key={t.id}
                    task={t}
                    query=""
                    onEdit={openEdit}
                    onDelete={setDeleteTarget}
                    onSelect={setSelectedTask}
                    selected={selectedTask?.id === t.id}
                  />
                ))}
                {tasks.length === 0 && <EmptyState onAdd={openNewTask} />}
              </div>
            </motion.div>
          )}

          {view === 'list' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <SearchBar ref={searchRef} value={query} onChange={setQuery} />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <FilterTabs active={filter} onChange={setFilter} counts={counts} />
                <div className="sm:hidden">
                  <SortControl value={sort} onChange={setSort} />
                </div>
              </div>

              {filtered.length === 0 ? (
                query ? (
                  <div className="py-12 text-center text-sakura-muted dark:text-night-text/60">
                    No tasks match "{query}".
                  </div>
                ) : (
                  <EmptyState onAdd={openNewTask} />
                )
              ) : (
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext items={filtered.map((t) => t.id)} strategy={verticalListSortingStrategy}>
                    <div className="space-y-3">
                      <AnimatePresence>
                        {filtered.map((task) => (
                          <SortableTaskCard
                            key={task.id}
                            task={task}
                            query={query}
                            onEdit={openEdit}
                            onDelete={setDeleteTarget}
                            onSelect={setSelectedTask}
                            selected={selectedTask?.id === task.id}
                          />
                        ))}
                      </AnimatePresence>
                    </div>
                  </SortableContext>
                </DndContext>
              )}
            </motion.div>
          )}
        </main>
      </div>

      <FloatingActionButton onClick={openNewTask} />

      <TaskForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        editingTask={editingTask}
      />
      <DeleteModal
        open={!!deleteTarget}
        task={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
