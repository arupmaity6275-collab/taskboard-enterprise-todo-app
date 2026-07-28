# Taskboard — Enterprise Todo Management Application

A production-structured Todo management app built with React 19, TypeScript, and an
enterprise feature-based architecture. Runs entirely on local dummy data today and is
wired to switch to a real REST API with a one-line config change.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS · React Router v7 · Axios · TanStack Query ·
React Hook Form · Zod · Framer Motion · Redux Toolkit · Lucide React

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and build for production
npm run preview   # preview the production build
```

Sign in with the pre-filled demo account on the login screen (any 6+ character password
works against the dummy repository).

## Architecture

```
src/
  app/                  Composition root: providers, router, env config, constants
    api/                Axios instance (ready, not yet wired to any live endpoint)
    config/             env.config.ts — single source of truth for runtime config
    constants/           Route paths and TanStack Query key factory
    providers/           QueryClient, Redux store, Theme providers
    routes/               Router config, ProtectedRoute, 404 page

  features/
    auth/                Login, dummy auth repository, useAuth hook, authSlice
    dashboard/           Stats cards and dashboard page (reads from the todos feature)
    todos/               The core feature:
      api/               todos.repository.ts (data source) -> todos.service.ts (business logic)
      hooks/             TanStack Query hooks: useTodos, useTodo, useTodoStats, useTodoMutations
      components/        TodoCard, TodoForm, TodoFilterBar
      pages/             List, Create, Edit, Details
      schemas/           Zod validation schema for the todo form
      data/              Local dummy JSON seed (todos.seed.ts)

  shared/
    components/ui/       Button, Input, Textarea, Select, Card, Badge, Modal, Pagination, SearchBar...
    components/feedback/ Loader, Skeleton, EmptyState, ErrorState, ConfirmDeleteDialog
    components/layout/   AppLayout (sidebar + header shell)
    store/                Redux store — scoped ONLY to auth, theme, and user info
    hooks / lib / utils / types   Cross-cutting helpers (cn, date utils, common types)
```

### Data flow (Repository Pattern)

```
Repository  ->  Service  ->  TanStack Query hooks  ->  Pages  ->  Components
```

- **Repository** (`todos.repository.ts`) is the only place that knows whether data comes
  from the in-memory dummy array or a real HTTP call.
- **Service** (`todos.service.ts`) holds pure business logic — filtering, sorting,
  pagination slicing, and stats derivation — with zero knowledge of HTTP or dummy data.
- **Query hooks** (`useTodos`, `useTodoMutations`, ...) handle caching, loading/error state,
  optimistic updates, and cache invalidation.
- **Pages/components** only ever call hooks — never the repository or service directly.

### Going live: switching off dummy data

1. Set `VITE_USE_DUMMY_DATA=false` (and `VITE_API_BASE_URL=https://your-api.com`) in a
   `.env` file.
2. That's it — `todos.repository.ts` and `auth.repository.ts` already contain the Axios
   calls behind the `env.useDummyData` branch. No changes are needed in services, hooks,
   or any UI component.

### State management

Redux Toolkit is intentionally kept small: **auth session, current user info, and theme**
only. Everything else — todos, filters, sort, pagination — lives in TanStack Query cache
and local component state, so server data is never duplicated into the client store.

### Forms & validation

Every form (login, create/edit todo) uses React Hook Form for field state and Zod for
schema validation via `@hookform/resolvers/zod`, giving typed, validated form values with
no manual parsing.

## Notes

- This is a learning-scale project structured like a real enterprise codebase — the
  patterns (Repository/Service/Query layering, barrel exports, path aliases, scoped Redux)
  are the same ones you'd want in a much larger app.
- Bundle size warning on build is expected for a single-chunk demo; route-based code
  splitting (`React.lazy` per page) is a natural next step before shipping to production.
