import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/Card';
import { ROUTES } from '@/app/constants/routes.constants';
import { useCreateTodo } from '../hooks/useTodoMutations';
import { TodoForm } from '../components/TodoForm';
import type { TodoFormValues } from '../schemas/todo.schema';

export function TodoCreatePage() {
  const navigate = useNavigate();
  const createTodo = useCreateTodo();

  function handleSubmit(values: TodoFormValues) {
    createTodo.mutate(
      values,
      { onSuccess: () => navigate(ROUTES.TODOS) },
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-6 text-2xl font-medium text-ink-900">New todo</h1>
      <Card>
        <CardHeader>
          <CardTitle>Todo details</CardTitle>
        </CardHeader>
        <CardContent>
          <TodoForm
            onSubmit={handleSubmit}
            onCancel={() => navigate(ROUTES.TODOS)}
            isSubmitting={createTodo.isPending}
            submitLabel="Create todo"
          />
        </CardContent>
      </Card>
    </div>
  );
}
