/**
 * Single source of truth for route paths. Import ROUTES instead of hardcoding
 * path strings in components, links, or the router configuration.
 */
export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/',
  TODOS: '/todos',
  TODO_CREATE: '/todos/new',
  TODO_EDIT: (id: string = ':id') => `/todos/${id}/edit`,
  TODO_DETAILS: (id: string = ':id') => `/todos/${id}`,
  NOT_FOUND: '*',
} as const;
