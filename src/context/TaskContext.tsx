import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Category, Task } from '../types';
import { DEFAULT_CATEGORIES, STORAGE_KEYS } from '../constants';
import { uid } from '../utils';

interface TaskContextValue {
  tasks: Task[];
  categories: Category[];
  addTask: (data: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completed' | 'order'>) => void;
  updateTask: (id: string, data: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  duplicateTask: (id: string) => void;
  toggleComplete: (id: string) => void;
  reorderTasks: (orderedIds: string[]) => void;
  addCategory: (name: string, color: string) => void;
  deleteCategory: (id: string) => void;
}

const TaskContext = createContext<TaskContextValue | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(() => load(STORAGE_KEYS.tasks, []));
  const [categories, setCategories] = useState<Category[]>(() =>
    load(STORAGE_KEYS.categories, DEFAULT_CATEGORIES)
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(categories));
  }, [categories]);

  const addTask: TaskContextValue['addTask'] = useCallback((data) => {
    setTasks((prev) => {
      const now = new Date().toISOString();
      const newTask: Task = {
        ...data,
        id: uid(),
        completed: false,
        createdAt: now,
        updatedAt: now,
        order: prev.length,
      };
      return [newTask, ...prev];
    });
  }, []);

  const updateTask: TaskContextValue['updateTask'] = useCallback((id, data) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, ...data, updatedAt: new Date().toISOString() } : t
      )
    );
  }, []);

  const deleteTask: TaskContextValue['deleteTask'] = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const duplicateTask: TaskContextValue['duplicateTask'] = useCallback((id) => {
    setTasks((prev) => {
      const original = prev.find((t) => t.id === id);
      if (!original) return prev;
      const now = new Date().toISOString();
      const copy: Task = {
        ...original,
        id: uid(),
        title: `${original.title} (copy)`,
        completed: false,
        createdAt: now,
        updatedAt: now,
        order: prev.length,
      };
      const idx = prev.findIndex((t) => t.id === id);
      return [...prev.slice(0, idx + 1), copy, ...prev.slice(idx + 1)];
    });
  }, []);

  const toggleComplete: TaskContextValue['toggleComplete'] = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() }
          : t
      )
    );
  }, []);

  const reorderTasks: TaskContextValue['reorderTasks'] = useCallback((orderedIds) => {
    setTasks((prev) => {
      const map = new Map(prev.map((t) => [t.id, t]));
      const reordered = orderedIds
        .map((id, i) => {
          const t = map.get(id);
          return t ? { ...t, order: i } : null;
        })
        .filter(Boolean) as Task[];
      const remaining = prev.filter((t) => !orderedIds.includes(t.id));
      return [...reordered, ...remaining];
    });
  }, []);

  const addCategory: TaskContextValue['addCategory'] = useCallback((name, color) => {
    setCategories((prev) => {
      if (prev.some((c) => c.name.toLowerCase() === name.toLowerCase())) return prev;
      return [...prev, { id: uid(), name, color }];
    });
  }, []);

  const deleteCategory: TaskContextValue['deleteCategory'] = useCallback((id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      tasks,
      categories,
      addTask,
      updateTask,
      deleteTask,
      duplicateTask,
      toggleComplete,
      reorderTasks,
      addCategory,
      deleteCategory,
    }),
    [tasks, categories, addTask, updateTask, deleteTask, duplicateTask, toggleComplete, reorderTasks, addCategory, deleteCategory]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTasks(): TaskContextValue {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
}
