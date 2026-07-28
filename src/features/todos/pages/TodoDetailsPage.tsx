import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/Card';
import { Badge } from '@/shared/components/ui/Badge';
import { Button } from '@/shared/components/ui/Button';
import { Loader } from '@/shared/components/feedback/Loader';
import { ErrorState } from '@/shared/components/feedback/ErrorState';
import { ConfirmDeleteDialog } from '@/shared/components/feedback/ConfirmDeleteDialog';
import { ROUTES } from '@/app/constants/routes.constants';
import { formatDateTime } from '@/shared/utils/date.utils';
import { useTodo } from '../hooks/useTodo';
import { useDeleteTodo } from '../hooks/useTodoMutations';
import { CATEGORY_META, PRIORITY_META, STATUS_META } from '../constants/todo.constants';
import { useState } from 'react';

export function TodoDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: todo, isLoading, isError, refetch } = useTodo(id);
  const deleteTodo = useDeleteTodo();
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (isLoading) return <Loader label="Loading todo…" />;
  if (isError || !todo) {
    return <ErrorState description="This todo could not be found." onRetry={() => refetch()} />;
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        to={ROUTES.TODOS}
        className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-ink-800"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to todos
      </Link>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <CardTitle>{todo.title}</CardTitle>
            <div className="flex shrink-0 gap-1">
              <Button variant="outline" size="sm" onClick={() => navigate(ROUTES.TODO_EDIT(todo.id))}>
                <Pencil className="h-4 w-4" />
                Edit
              </Button>
              <Button variant="danger" size="sm" onClick={() => setConfirmOpen(true)}>
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-sm leading-relaxed text-ink-600">
            {todo.description || 'No description provided.'}
          </p>

          <div className="flex flex-wrap gap-2">
            <Badge variant={STATUS_META[todo.status].badge}>{STATUS_META[todo.status].label}</Badge>
            <Badge variant={PRIORITY_META[todo.priority].badge}>
              {PRIORITY_META[todo.priority].label} priority
            </Badge>
            <Badge variant="neutral">{CATEGORY_META[todo.category].label}</Badge>
          </div>

          <dl className="grid grid-cols-2 gap-4 border-t border-ink-100 pt-4 text-sm">
            <div>
              <dt className="text-ink-400">Due date</dt>
              <dd className="mt-0.5 font-medium text-ink-800">{formatDateTime(todo.dueDate)}</dd>
            </div>
            <div>
              <dt className="text-ink-400">Created</dt>
              <dd className="mt-0.5 font-medium text-ink-800">{formatDateTime(todo.createdAt)}</dd>
            </div>
            <div>
              <dt className="text-ink-400">Last updated</dt>
              <dd className="mt-0.5 font-medium text-ink-800">{formatDateTime(todo.updatedAt)}</dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      <ConfirmDeleteDialog
        isOpen={confirmOpen}
        itemLabel={todo.title}
        isDeleting={deleteTodo.isPending}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() =>
          deleteTodo.mutate(todo.id, { onSuccess: () => navigate(ROUTES.TODOS) })
        }
      />
    </div>
  );
}
