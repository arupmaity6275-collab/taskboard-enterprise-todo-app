import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, ListTodo, CalendarClock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/shared/components/ui/Card';
import { Loader } from '@/shared/components/feedback/Loader';
import { ErrorState } from '@/shared/components/feedback/ErrorState';
import { EmptyState } from '@/shared/components/feedback/EmptyState';
import { Badge } from '@/shared/components/ui/Badge';
import { ROUTES } from '@/app/constants/routes.constants';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useTodoStats } from '@/features/todos/hooks/useTodoStats';
import { useTodos } from '@/features/todos/hooks/useTodos';
import { PRIORITY_META, STATUS_META } from '@/features/todos/constants/todo.constants';
import { isDueToday } from '@/shared/utils/date.utils';
import { StatCard } from '../components/StatCard';
import Profile from "./Profile";

export function DashboardPage() {
  const { user } = useAuth();
  const { data: stats, isLoading: statsLoading, isError: statsError, refetch: refetchStats } =
    useTodoStats();

  const { todos, isLoading: todosLoading } = useTodos({
    filters: { search: '', status: 'all', priority: 'all', category: 'all' },
    sort: { field: 'dueDate', direction: 'asc' },
    page: 1,
    pageSize: 100,
  });

  const todaysTasks = useMemo(
    () => todos.filter((t) => isDueToday(t.dueDate) && t.status !== 'completed'),
    [todos],
  );

  const firstName = user?.name?.split(' ')[0] ?? 'there';

  return (
    <div className="mx-auto max-w-5xl">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6">
        <h1 className="text-2xl font-medium text-ink-900">Welcome back, {firstName}</h1>
        <p className="text-sm text-ink-500">Here's where things stand across your todos today.</p>
      </motion.div>

      {/* Profile Component */}
      <Profile />

      {statsLoading ? (
        <Loader label="Loading dashboard…" />
      ) : statsError || !stats ? (
        <ErrorState onRetry={() => refetchStats()} />
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatCard label="Total todos" value={stats.total} icon={ListTodo} accent="neutral" delay={0} />
          <StatCard
            label="Completed"
            value={stats.completed}
            icon={CheckCircle2}
            accent="signal"
            delay={0.05}
          />
          <StatCard label="Pending" value={stats.pending} icon={Circle} accent="amber" delay={0.1} />
          <StatCard
            label="Due today"
            value={stats.dueToday}
            icon={CalendarClock}
            accent="ember"
            delay={0.15}
          />
        </div>
      )}

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Today's tasks</CardTitle>
          <CardDescription>Everything due today that isn't finished yet.</CardDescription>
        </CardHeader>
        <CardContent>
          {todosLoading ? (
            <Loader label="Loading tasks…" />
          ) : todaysTasks.length === 0 ? (
            <EmptyState title="Nothing due today" description="Enjoy the clear runway." />
          ) : (
            <ul className="divide-y divide-ink-100">
              {todaysTasks.map((todo) => (
                <li key={todo.id} className="flex items-center justify-between gap-4 py-3">
                  <Link
                    to={ROUTES.TODO_DETAILS(todo.id)}
                    className="min-w-0 flex-1 truncate font-medium text-ink-800 hover:text-signal"
                  >
                    {todo.title}
                  </Link>
                  <div className="flex shrink-0 gap-2">
                    <Badge variant={STATUS_META[todo.status].badge}>{STATUS_META[todo.status].label}</Badge>
                    <Badge variant={PRIORITY_META[todo.priority].badge}>
                      {PRIORITY_META[todo.priority].label}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
