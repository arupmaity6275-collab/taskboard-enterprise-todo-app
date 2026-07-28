import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/Card';
import { Loader } from '@/shared/components/feedback/Loader';
import { ErrorState } from '@/shared/components/feedback/ErrorState';
import { ROUTES } from '@/app/constants/routes.constants';
import { useTodo } from '../hooks/useTodo';
import { useUpdateTodo } from '../hooks/useTodoMutations';
import { TodoForm } from '../components/TodoForm';
import type { TodoFormValues } from '../schemas/todo.schema';

export function TodoEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: todo, isLoading, isError, refetch } = useTodo(id);
  const updateTodo = useUpdateTodo();

  function handleSubmit(values: TodoFormValues) {
    if (!id) return;
    updateTodo.mutate(
      { id, payload: values },
      { onSuccess: () => navigate(ROUTES.TODOS) },
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-6 text-2xl font-medium text-ink-900">Edit todo</h1>
      <Card>
        <CardHeader>
          <CardTitle>Todo details</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <Loader label="Loading todo…" />
          ) : isError || !todo ? (
            <ErrorState description="This todo could not be found." onRetry={() => refetch()} />
          ) : (
            <TodoForm
              defaultValues={{
                title: todo.title,
                description: todo.description,
                priority: todo.priority,
                status: todo.status,
                category: todo.category,
                dueDate: todo.dueDate.slice(0, 10),
              }}
              onSubmit={handleSubmit}
              onCancel={() => navigate(ROUTES.TODOS)}
              isSubmitting={updateTodo.isPending}
              submitLabel="Save changes"
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
