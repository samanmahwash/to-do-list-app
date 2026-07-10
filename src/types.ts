export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export type CategoryName =
  | 'Work'
  | 'Study'
  | 'Personal'
  | 'Shopping'
  | 'Health'
  | string;

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  category: string;
  dueDate: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  order: number;
}

export type FilterType =
  | 'all'
  | 'active'
  | 'completed'
  | 'today'
  | 'upcoming'
  | 'overdue'
  | 'high-priority';

export type SortType = 'due-date' | 'priority' | 'created' | 'alphabetical';

export type ToastVariant = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
}
