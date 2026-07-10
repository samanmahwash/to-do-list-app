import { ArrowUpDown } from 'lucide-react';
import type { SortType } from '../../types';
import { SORT_OPTIONS } from '../../constants';

interface SortControlProps {
  value: SortType;
  onChange: (s: SortType) => void;
}

export function SortControl({ value, onChange }: SortControlProps) {
  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown size={16} className="text-sakura-muted dark:text-night-text/50" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortType)}
        className="input-base cursor-pointer py-2 text-sm"
        aria-label="Sort tasks"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>Sort: {o.label}</option>
        ))}
      </select>
    </div>
  );
}
