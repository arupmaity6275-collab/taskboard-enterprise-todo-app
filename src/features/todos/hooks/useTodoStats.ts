import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/app/constants/queryKeys.constants';
import { todosService } from '../api/todos.service';

export function useTodoStats() {
  return useQuery({
    queryKey: queryKeys.todos.stats(),
    queryFn: async () => {
      const todos = await todosService.list();
      return todosService.computeStats(todos);
    },
    staleTime: 30_000,
  });
}
