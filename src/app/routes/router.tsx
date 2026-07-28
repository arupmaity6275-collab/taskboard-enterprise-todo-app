import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '@/shared/components/layout/AppLayout';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage';
import { TodoListPage } from '@/features/todos/pages/TodoListPage';
import { TodoCreatePage } from '@/features/todos/pages/TodoCreatePage';
import { TodoEditPage } from '@/features/todos/pages/TodoEditPage';
import { TodoDetailsPage } from '@/features/todos/pages/TodoDetailsPage';
import { ROUTES } from '@/app/constants/routes.constants';
import { ProtectedRoute } from './ProtectedRoute';
import { NotFoundPage } from './NotFoundPage';

export const router = createBrowserRouter([
  {
    path: ROUTES.LOGIN,
    element: <LoginPage />,
  },
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: ROUTES.DASHBOARD, element: <DashboardPage /> },
      { path: ROUTES.TODOS, element: <TodoListPage /> },
      { path: ROUTES.TODO_CREATE, element: <TodoCreatePage /> },
      { path: ROUTES.TODO_EDIT(), element: <TodoEditPage /> },
      { path: ROUTES.TODO_DETAILS(), element: <TodoDetailsPage /> },
    ],
  },
  {
    path: ROUTES.NOT_FOUND,
    element: <NotFoundPage />,
  },
]);
