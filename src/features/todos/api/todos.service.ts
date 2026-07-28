import { todosRepository } from './todos.repository';
import type {
  CreateTodoPayload,
  Todo,
  TodoFilters,
  TodoSortField,
  TodoStats,
  UpdateTodoPayload,
} from '../types/todo.types';
import { isDueToday } from '@/shared/utils/date.utils';
import type { SortDirection } from '@/shared/types/common.types';

const PRIORITY_WEIGHT: Record<Todo['priority'], number> = { low: 0, medium: 1, high: 2 };

/**
 * Service layer: pure business logic that has nothing to do with HTTP or
 * dummy data. It composes Repository calls and applies filtering, sorting,
 * and derived-stat calculations, so Query hooks stay thin and components
 * never reimplement this logic themselves.
 */
export const todosService = {
  async list(): Promise<Todo[]> {
    return todosRepository.getAll();
  },

  async getById(id: string): Promise<Todo | undefined> {
    return todosRepository.getById(id);
  },

  async create(payload: CreateTodoPayload): Promise<Todo> {
    return todosRepository.create(payload);
  },

  async update(id: string, payload: UpdateTodoPayload): Promise<Todo> {
    return todosRepository.update(id, payload);
  },

  async remove(id: string): Promise<{ id: string }> {
    return todosRepository.remove(id);
  },

  /** Applies search + status/priority/category filters to an already-fetched list. */
  applyFilters(todos: Todo[], filters: TodoFilters): Todo[] {
    const search = filters.search.trim().toLowerCase();
    return todos.filter((todo) => {
      const matchesSearch =
        search.length === 0 ||
        todo.title.toLowerCase().includes(search) ||
        todo.description.toLowerCase().includes(search);
      const matchesStatus = filters.status === 'all' || todo.status === filters.status;
      const matchesPriority = filters.priority === 'all' || todo.priority === filters.priority;
      const matchesCategory = filters.category === 'all' || todo.category === filters.category;
      return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
    });
  },

  /** Sorts a list of todos by due date, priority, or creation date. */
  applySort(todos: Todo[], field: TodoSortField, direction: SortDirection): Todo[] {
    const sorted = [...todos].sort((a, b) => {
      if (field === 'priority') {
        return PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority];
      }
      return new Date(a[field]).getTime() - new Date(b[field]).getTime();
    });
    return direction === 'desc' ? sorted.reverse() : sorted;
  },

  /** Slices a filtered/sorted list into a single page for client-side pagination. */
  paginate(todos: Todo[], page: number, pageSize: number): Todo[] {
    const start = (page - 1) * pageSize;
    return todos.slice(start, start + pageSize);
  },

  /** Derives dashboard statistics from the full todo list. */
  computeStats(todos: Todo[]): TodoStats {
    return {
      total: todos.length,
      completed: todos.filter((t) => t.status === 'completed').length,
      pending: todos.filter((t) => t.status !== 'completed').length,
      dueToday: todos.filter((t) => isDueToday(t.dueDate) && t.status !== 'completed').length,
    };
  },
};
