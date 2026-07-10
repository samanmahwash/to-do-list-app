import { useMemo, useState } from 'react';
import { useTasks } from '../context/TaskContext';
import type { FilterType, SortType, Task } from '../types';
import { isOverdue, isToday, isUpcoming, sortTasks } from '../utils';

export function useFilteredTasks(
  filter: FilterType,
  sort: SortType,
  query: string,
  selectedCategory: string | null
) {
  const { tasks } = useTasks();
  const [manualOrder, setManualOrder] = useState(false);

  const filtered = useMemo(() => {
    let result: Task[] = tasks;

    switch (filter) {
      case 'active':
        result = result.filter((t) => !t.completed);
        break;
      case 'completed':
        result = result.filter((t) => t.completed);
        break;
      case 'today':
        result = result.filter((t) => isToday(t) && !t.completed);
        break;
      case 'upcoming':
        result = result.filter((t) => isUpcoming(t) && !t.completed);
        break;
      case 'overdue':
        result = result.filter((t) => isOverdue(t));
        break;
      case 'high-priority':
        result = result.filter((t) => (t.priority === 'high' || t.priority === 'urgent') && !t.completed);
        break;
    }

    if (selectedCategory) {
      result = result.filter((t) => t.category === selectedCategory);
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    const sorted = sortTasks(result, sort);
    return sorted;
  }, [tasks, filter, sort, query, selectedCategory]);

  return { filtered, count: filtered.length, manualOrder, setManualOrder };
}
