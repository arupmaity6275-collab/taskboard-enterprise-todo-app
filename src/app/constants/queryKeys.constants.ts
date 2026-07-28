/**
 * Centralized TanStack Query key factory.
 * Keeping keys here (rather than scattered inline arrays) prevents typos that
 * silently break cache invalidation, and gives every feature one place to
 * look up what a key depends on.
 */
export const queryKeys = {
  todos: {
    all: ['todos'] as const,
    lists: () => [...queryKeys.todos.all, 'list'] as const,
    list: (filters: unknown) => [...queryKeys.todos.lists(), filters] as const,
    details: () => [...queryKeys.todos.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.todos.details(), id] as const,
    stats: () => [...queryKeys.todos.all, 'stats'] as const,
  },
  auth: {
    session: ['auth', 'session'] as const,
  },
} as const;
