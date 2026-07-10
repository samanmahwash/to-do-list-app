import { AnimatePresence, motion } from 'framer-motion';
import { Folder, Plus, Tags, X } from 'lucide-react';
import { useState } from 'react';
import { useTasks } from '../../context/TaskContext';
import { CATEGORY_COLORS } from '../../constants';
import { CategoryChip } from '../UI/CategoryChip';
import { Button } from '../UI/Button';
import { cx } from '../../utils';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  selectedCategory: string | null;
  onSelectCategory: (name: string | null) => void;
}

export function Sidebar({ open, onClose, selectedCategory, onSelectCategory }: SidebarProps) {
  const { categories, addCategory, deleteCategory, tasks } = useTasks();
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [color, setColor] = useState(CATEGORY_COLORS[0]);

  function handleAdd() {
    if (!name.trim()) return;
    addCategory(name.trim(), color);
    setName('');
    setColor(CATEGORY_COLORS[Math.floor(Math.random() * CATEGORY_COLORS.length)]);
    setAdding(false);
  }

  const content = (
    <div className="flex h-full flex-col gap-6 p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Tags size={18} className="text-sakura-blossom" />
          <h2 className="font-heading text-base font-semibold">Categories</h2>
        </div>
        <button
          onClick={() => setAdding((a) => !a)}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-sakura-blossom/15 text-sakura-blossom hover:bg-sakura-blossom/25"
          aria-label="Add category"
        >
          <Plus size={16} />
        </button>
      </div>

      <button
        onClick={() => onSelectCategory(null)}
        className={cx(
          'flex items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium transition-colors',
          selectedCategory === null
            ? 'bg-sakura-blossom/15 text-sakura-blossom'
            : 'text-sakura-muted hover:bg-sakura-pink/60 dark:text-night-text/70 dark:hover:bg-white/5'
        )}
      >
        <span className="flex items-center gap-2">
          <Folder size={16} /> All Tasks
        </span>
        <span className="text-xs opacity-70">{tasks.length}</span>
      </button>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => {
          const count = tasks.filter((t) => t.category === c.name).length;
          return (
            <div key={c.id} className="group relative">
              <CategoryChip
                label={c.name}
                color={c.color}
                active={selectedCategory === c.name}
                onClick={() => onSelectCategory(selectedCategory === c.name ? null : c.name)}
                count={count}
                size="sm"
              />
              {categories.length > 1 && (
                <button
                  onClick={() => {
                    deleteCategory(c.id);
                    if (selectedCategory === c.name) onSelectCategory(null);
                  }}
                  className="absolute -right-1 -top-1 hidden h-4 w-4 items-center justify-center rounded-full bg-rose-400 text-white group-hover:flex"
                  aria-label={`Delete ${c.name} category`}
                >
                  <X size={10} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {adding && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3 overflow-hidden"
          >
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              placeholder="Category name"
              className="input-base text-sm"
            />
            <div className="flex flex-wrap gap-2">
              {CATEGORY_COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={cx(
                    'h-7 w-7 rounded-full ring-offset-2 ring-offset-sakura-white dark:ring-offset-night-bg transition-transform hover:scale-110',
                    color === c && 'ring-2 ring-sakura-ink dark:ring-night-text'
                  )}
                  style={{ backgroundColor: c }}
                  aria-label={`Pick color ${c}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={handleAdd}>Add</Button>
              <Button size="sm" variant="ghost" onClick={() => setAdding(false)}>Cancel</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-auto rounded-3xl bg-gradient-to-br from-sakura-blossom/15 to-sakura-matcha/15 p-4 text-center">
        <p className="font-heading text-sm font-semibold text-sakura-ink dark:text-night-text">
          Stay calm, stay focused
        </p>
        <p className="mt-1 text-xs text-sakura-muted dark:text-night-text/50">
          Like cherry blossoms, each task blooms and passes.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="glass sticky top-24 ml-6 h-[calc(100vh-7rem)] rounded-4xl">
          {content}
        </div>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-sakura-ink/20 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />
            <motion.aside
              className="fixed left-0 top-0 z-50 h-full w-72 lg:hidden"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="glass h-full">
                <button
                  onClick={onClose}
                  className="absolute right-3 top-3 z-10 rounded-full p-1.5 text-sakura-muted hover:bg-sakura-pink/60 dark:hover:bg-white/10"
                  aria-label="Close sidebar"
                >
                  <X size={18} />
                </button>
                {content}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
