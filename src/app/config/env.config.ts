/**
 * Centralized environment configuration. Every place in the app that needs
 * an env-derived value should import from here rather than reading
 * `import.meta.env` directly, so there is exactly one file to change when
 * the app moves from dummy data to a real backend.
 */
export const env = {
  /** Base URL for the real REST API. Unused while USE_DUMMY_DATA is true. */
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'https://api.example.com',

  /** Master switch: true = Repository layer serves local dummy JSON,
   *  false = Repository layer calls the Axios REST client instead.
   *  Flipping this is the ONLY change needed to go live — see
   *  features/todos/api/todos.repository.ts for how it's consumed. */
  useDummyData: (import.meta.env.VITE_USE_DUMMY_DATA ?? 'true') !== 'false',

  isDev: import.meta.env.DEV,
} as const;
