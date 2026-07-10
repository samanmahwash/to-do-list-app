import { motion } from 'framer-motion';
import { Menu, Plus, Search } from 'lucide-react';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';

interface NavbarProps {
  onToggleSidebar: () => void;
  onNewTask: () => void;
  onSearchClick: () => void;
}

export function Navbar({ onToggleSidebar, onNewTask, onSearchClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 px-4 sm:px-6 pt-4 pb-2">
      <motion.nav
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass mx-auto flex max-w-7xl items-center gap-3 rounded-3xl px-4 py-3"
      >
        <button
          onClick={onToggleSidebar}
          className="flex h-10 w-10 items-center justify-center rounded-2xl text-sakura-ink hover:bg-sakura-pink/60 dark:text-night-text dark:hover:bg-white/10 lg:hidden"
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-sakura-blossom to-sakura-rose shadow-petal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2c2.5 3 2.5 6 0 9 2.5 1 5 0 7-3-1 4-3 6-7 6s-6-2-7-6c2 3 4.5 4 7 3-2.5-3-2.5-6 0-9z"
                fill="white"
                opacity={0.95}
              />
            </svg>
          </div>
          <div className="hidden sm:block">
            <h1 className="font-heading text-lg font-bold leading-none text-sakura-ink dark:text-night-text">
              Sakura Tasks
            </h1>
            <p className="text-[11px] text-sakura-muted dark:text-night-text/50">Bloom your day</p>
          </div>
        </div>

        <button
          onClick={onSearchClick}
          className="ml-auto hidden items-center gap-2 rounded-2xl glass-soft px-3 py-2 text-sm text-sakura-muted hover:text-sakura-ink dark:text-night-text/50 dark:hover:text-night-text md:flex lg:w-64"
          aria-label="Search tasks"
        >
          <Search size={16} />
          <span>Search tasks…</span>
          <kbd className="ml-auto rounded-md bg-white/60 px-1.5 py-0.5 text-[10px] font-medium dark:bg-night-card/60">Ctrl K</kbd>
        </button>

        <button
          onClick={onSearchClick}
          className="ml-auto flex h-10 w-10 items-center justify-center rounded-2xl glass-soft text-sakura-ink dark:text-night-text md:hidden"
          aria-label="Search"
        >
          <Search size={18} />
        </button>

        <ThemeToggle />

        <button
          onClick={onNewTask}
          className="btn-base bg-sakura-blossom text-white shadow-petal hover:bg-sakura-blossom/90 active:scale-95 px-3 py-2 text-sm"
        >
          <Plus size={18} />
          <span className="hidden sm:inline">New Task</span>
        </button>
      </motion.nav>
    </header>
  );
}
