import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/app/constants/queryKeys.constants';
import { todosService } from '../api/todos.service';
import type { SortDirection } from '@/shared/types/common.types';
import type { TodoFilters, TodoSortField } from '../types/todo.types';

export interface UseTodosOptions {
  filters: TodoFilters;
  sort: { field: TodoSortField; direction: SortDirection };
  page: number;
  pageSize: number;
}

/**
 * Fetches the full todo list (cached by TanStack Query) and derives the
 * filtered, sorted, paginated view via the Service layer. Filtering client-side
 * keeps the dummy-data demo instant; a real API would eventually accept these
 * as query params, at which point only `todosService.list` needs to change.
 */
export function useTodos({ filters, sort, page, pageSize }: UseTodosOptions) {
  const query = useQuery({
    queryKey: queryKeys.todos.lists(),
    queryFn: () => todosService.list(),
    staleTime: 30_000,
  });

  const filtered = useMemo(
    () => (query.data ? todosService.applyFilters(query.data, filters) : []),
    [query.data, filters],
  );

  const sorted = useMemo(
    () => todosService.applySort(filtered, sort.field, sort.direction),
    [filtered, sort.field, sort.direction],
  );

  const paginated = useMemo(
    () => todosService.paginate(sorted, page, pageSize),
    [sorted, page, pageSize],
  );

  return {
    todos: paginated,
    totalFiltered: sorted.length,
    totalPages: Math.max(1, Math.ceil(sorted.length / pageSize)),
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error as Error | null,
    refetch: query.refetch,
  };
}
