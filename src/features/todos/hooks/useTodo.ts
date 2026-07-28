import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/app/constants/queryKeys.constants';
import { todosService } from '../api/todos.service';

export function useTodo(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.todos.detail(id ?? ''),
    queryFn: () => todosService.getById(id as string),
    enabled: Boolean(id),
  });
}
