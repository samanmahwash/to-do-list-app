import dayjs from 'dayjs';
import type { Task } from '../types';
import { DAILY_GOAL, PRIORITY_META } from '../constants';

export function uid(): string {
  return (
    Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  ).toUpperCase();
}

export function formatDate(date: string | null): string {
  if (!date) return 'No due date';
  const d = dayjs(date);
  const today = dayjs().startOf('day');
  const diff = d.startOf('day').diff(today, 'day');
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  if (diff > 1 && diff < 7) return `In ${diff} days`;
  if (diff < -1 && diff > -7) return `${Math.abs(diff)} days ago`;
  return d.format('MMM D, YYYY');
}

export function isOverdue(task: Task): boolean {
  if (!task.dueDate || task.completed) return false;
  return dayjs(task.dueDate).isBefore(dayjs().startOf('day'));
}

export function isToday(task: Task): boolean {
  if (!task.dueDate) return false;
  return dayjs(task.dueDate).isSame(dayjs(), 'day');
}

export function isUpcoming(task: Task): boolean {
  if (!task.dueDate) return false;
  return dayjs(task.dueDate).isAfter(dayjs().startOf('day'));
}

export function priorityRank(p: Task['priority']): number {
  return PRIORITY_META[p].rank;
}

export function sortTasks(tasks: Task[], sort: string): Task[] {
  const sorted = [...tasks];
  switch (sort) {
    case 'due-date':
      sorted.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      });
      break;
    case 'priority':
      sorted.sort((a, b) => priorityRank(b.priority) - priorityRank(a.priority));
      break;
    case 'created':
      sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
    case 'alphabetical':
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    default:
      sorted.sort((a, b) => a.order - b.order);
  }
  return sorted;
}

export function highlightMatch(text: string, query: string): string {
  if (!query.trim()) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(${escaped})`, 'gi');
  return text.replace(re, '<mark>$1</mark>');
}

export function safeHtml(html: string) {
  return { __html: html };
}

export interface TaskStats {
  total: number;
  completed: number;
  active: number;
  overdue: number;
  completionPct: number;
  todayCompleted: number;
  dailyGoal: number;
  dailyPct: number;
  weekly: number[];
  monthly: number[];
}

export function computeStats(tasks: Task[]): TaskStats {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const active = total - completed;
  const overdue = tasks.filter(isOverdue).length;
  const completionPct = total ? Math.round((completed / total) * 100) : 0;

  const today = dayjs().startOf('day');
  const todayCompleted = tasks.filter(
    (t) => t.completed && t.updatedAt && dayjs(t.updatedAt).isSame(today, 'day')
  ).length;
  const dailyPct = Math.min(100, Math.round((todayCompleted / DAILY_GOAL) * 100));

  const weekly = Array.from({ length: 7 }, (_, i) => {
    const day = today.subtract(6 - i, 'day');
    return tasks.filter(
      (t) => t.completed && t.updatedAt && dayjs(t.updatedAt).isSame(day, 'day')
    ).length;
  });

  const monthly = Array.from({ length: 30 }, (_, i) => {
    const day = today.subtract(29 - i, 'day');
    return tasks.filter(
      (t) => t.completed && t.updatedAt && dayjs(t.updatedAt).isSame(day, 'day')
    ).length;
  });

  return {
    total,
    completed,
    active,
    overdue,
    completionPct,
    todayCompleted,
    dailyGoal: DAILY_GOAL,
    dailyPct,
    weekly,
    monthly,
  };
}

export const cx = (...classes: (string | false | null | undefined)[]): string =>
  classes.filter(Boolean).join(' ');
