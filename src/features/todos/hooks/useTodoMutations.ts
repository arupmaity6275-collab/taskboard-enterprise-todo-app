import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/app/constants/queryKeys.constants';
import { todosService } from '../api/todos.service';
import type { CreateTodoPayload, Todo, UpdateTodoPayload } from '../types/todo.types';

/**
 * Create mutation. On success, invalidates the list + stats caches so the
 * dashboard and todo list pick up the new item without a manual refetch.
 */
export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTodoPayload) => todosService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() });
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.stats() });
    },
  });
}

/**
 * Update mutation with an optimistic update: the list cache is patched
 * immediately so the UI feels instant, then rolled back automatically if
 * the request fails.
 */
export function useUpdateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateTodoPayload }) =>
      todosService.update(id, payload),

    onMutate: async ({ id, payload }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.lists() });
      const previousTodos = queryClient.getQueryData<Todo[]>(queryKeys.todos.lists());

      queryClient.setQueryData<Todo[]>(queryKeys.todos.lists(), (old) =>
        old?.map((todo) => (todo.id === id ? { ...todo, ...payload } : todo)),
      );

      return { previousTodos };
    },

    onError: (_err, _variables, context) => {
      if (context?.previousTodos) {
        queryClient.setQueryData(queryKeys.todos.lists(), context.previousTodos);
      }
    },

    onSettled: (_data, _err, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() });
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.stats() });
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.detail(variables.id) });
    },
  });
}

/**
 * Delete mutation, also optimistic: the row disappears from the list
 * immediately and is restored if the backend call fails.
 */
export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => todosService.remove(id),

    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.lists() });
      const previousTodos = queryClient.getQueryData<Todo[]>(queryKeys.todos.lists());

      queryClient.setQueryData<Todo[]>(queryKeys.todos.lists(), (old) =>
        old?.filter((todo) => todo.id !== id),
      );

      return { previousTodos };
    },

    onError: (_err, _id, context) => {
      if (context?.previousTodos) {
        queryClient.setQueryData(queryKeys.todos.lists(), context.previousTodos);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() });
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.stats() });
    },
  });
}
