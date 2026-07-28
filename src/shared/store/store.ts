import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from '@/features/auth/store/authSlice';
import { themeReducer } from './themeSlice';

/**
 * Redux Toolkit is intentionally scoped to global, cross-cutting concerns
 * only: authentication session, current user info (nested under `auth`),
 * and theme. Everything else — todos, filters, pagination, server state —
 * lives in TanStack Query and local component state, per the architecture
 * decision to keep Redux small and avoid duplicating server cache in a
 * client store.
 */
export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
