import type { Category, Priority, SortType } from '../types';

export const STORAGE_KEYS = {
  tasks: 'sakura.tasks',
  theme: 'sakura.theme',
  categories: 'sakura.categories',
} as const;

export const PRIORITY_LEVELS: Priority[] = ['low', 'medium', 'high', 'urgent'];

export const PRIORITY_META: Record<
  Priority,
  { label: string; bg: string; text: string; dot: string; ring: string; rank: number }
> = {
  low: {
    label: 'Low',
    bg: 'bg-sakura-matcha/25',
    text: 'text-emerald-700',
    dot: 'bg-emerald-400',
    ring: 'ring-emerald-300/40',
    rank: 1,
  },
  medium: {
    label: 'Medium',
    bg: 'bg-sakura-lavender/30',
    text: 'text-violet-700',
    dot: 'bg-violet-400',
    ring: 'ring-violet-300/40',
    rank: 2,
  },
  high: {
    label: 'High',
    bg: 'bg-sakura-peach/40',
    text: 'text-orange-700',
    dot: 'bg-orange-400',
    ring: 'ring-orange-300/40',
    rank: 3,
  },
  urgent: {
    label: 'Urgent',
    bg: 'bg-sakura-blossom/25',
    text: 'text-rose-700',
    dot: 'bg-rose-500',
    ring: 'ring-rose-300/50',
    rank: 4,
  },
};

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'work', name: 'Work', color: '#F29AA3' },
  { id: 'study', name: 'Study', color: '#BFD8C1' },
  { id: 'personal', name: 'Personal', color: '#F7B8C8' },
  { id: 'shopping', name: 'Shopping', color: '#FFD6C8' },
  { id: 'health', name: 'Health', color: '#D9C8F2' },
];

export const CATEGORY_COLORS = [
  '#F29AA3',
  '#F7B8C8',
  '#BFD8C1',
  '#FFD6C8',
  '#D9C8F2',
  '#9EC9D8',
  '#E8B7D4',
  '#C5E0C5',
];

export const SORT_OPTIONS: { value: SortType; label: string }[] = [
  { value: 'due-date', label: 'Due Date' },
  { value: 'priority', label: 'Priority' },
  { value: 'created', label: 'Created Date' },
  { value: 'alphabetical', label: 'Alphabetical' },
];

export const DAILY_GOAL = 5;
