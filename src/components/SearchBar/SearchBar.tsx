import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { cx } from '../../utils';

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  className?: string;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ value, onChange, className }, ref) => (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cx('relative', className)}
    >
      <Search
        size={18}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sakura-muted dark:text-night-text/40"
      />
      <input
        ref={ref}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search your tasks…"
        className="input-base pl-11 pr-10"
        aria-label="Search tasks"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-sakura-muted hover:bg-sakura-pink/60 hover:text-sakura-ink dark:hover:bg-white/10 dark:hover:text-night-text"
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}
    </motion.div>
  )
);
SearchBar.displayName = 'SearchBar';
