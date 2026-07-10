import { motion } from 'framer-motion';
import type { FilterType } from '../../types';
import { cx } from '../../utils';

interface FilterTabsProps {
  active: FilterType;
  onChange: (f: FilterType) => void;
  counts: Record<FilterType, number>;
}

const FILTERS: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
  { key: 'today', label: 'Today' },
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'overdue', label: 'Overdue' },
  { key: 'high-priority', label: 'High Priority' },
];

export function FilterTabs({ active, onChange, counts }: FilterTabsProps) {
  return (
    <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
      {FILTERS.map((f) => {
        const isActive = active === f.key;
        return (
          <motion.button
            key={f.key}
            onClick={() => onChange(f.key)}
            whileTap={{ scale: 0.96 }}
            className={cx(
              'relative flex shrink-0 items-center gap-1.5 rounded-2xl px-3.5 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'text-white'
                : 'glass-soft text-sakura-muted hover:text-sakura-ink dark:text-night-text/60 dark:hover:text-night-text'
            )}
            aria-pressed={isActive}
          >
            {isActive && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-2xl bg-gradient-to-r from-sakura-blossom to-sakura-rose shadow-petal"
                transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              />
            )}
            <span className="relative">{f.label}</span>
            <span
              className={cx(
                'relative rounded-full px-1.5 text-[10px] font-semibold',
                isActive ? 'bg-white/30' : 'bg-sakura-pink/70 dark:bg-white/10'
              )}
            >
              {counts[f.key] ?? 0}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
