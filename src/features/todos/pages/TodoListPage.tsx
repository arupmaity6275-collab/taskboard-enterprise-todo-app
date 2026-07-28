import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { Pagination } from '@/shared/components/ui/Pagination';
import { EmptyState } from '@/shared/components/feedback/EmptyState';
import { ErrorState } from '@/shared/components/feedback/ErrorState';
import { TodoRowSkeleton } from '@/shared/components/feedback/Skeleton';
import { ConfirmDeleteDialog } from '@/shared/components/feedback/ConfirmDeleteDialog';
import { ROUTES } from '@/app/constants/routes.constants';
import { useTodos } from '../hooks/useTodos';
import { useDeleteTodo, useUpdateTodo } from '../hooks/useTodoMutations';
import { TodoFilterBar } from '../components/TodoFilterBar';
import { TodoCard } from '../components/TodoCard';
import type { Todo, TodoFilters, TodoSortField } from '../types/todo.types';
import type { SortDirection } from '@/shared/types/common.types';

const PAGE_SIZE = 6;

const DEFAULT_FILTERS: TodoFilters = {
  search: '',
  status: 'all',
  priority: 'all',
  category: 'all',
};

export function TodoListPage() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<TodoFilters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<{ field: TodoSortField; direction: SortDirection }>({
    field: 'dueDate',
    direction: 'asc',
  });
  const [page, setPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState<Todo | null>(null);

  const { todos, totalPages, isLoading, isError, error, refetch } = useTodos({
    filters,
    sort,
    page,
    pageSize: PAGE_SIZE,
  });

  const updateTodo = useUpdateTodo();
  const deleteTodo = useDeleteTodo();

  function handleFiltersChange(next: TodoFilters) {
    setFilters(next);
    setPage(1);
  }

  function handleToggleComplete(todo: Todo) {
    updateTodo.mutate({
      id: todo.id,
      payload: { status: todo.status === 'completed' ? 'pending' : 'completed' },
    });
  }

  function handleConfirmDelete() {
    if (!pendingDelete) return;
    deleteTodo.mutate(pendingDelete.id, {
      onSuccess: () => setPendingDelete(null),
    });
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-ink-900">Todos</h1>
          <p className="text-sm text-ink-500">Search, filter, and manage every task in one place.</p>
        </div>
        <Button onClick={() => navigate(ROUTES.TODO_CREATE)}>
          <Plus className="h-4 w-4" />
          New todo
        </Button>
      </div>

      <Card>
        <TodoFilterBar
          filters={filters}
          onFiltersChange={handleFiltersChange}
          sort={sort}
          onSortChange={setSort}
        />

        {isLoading ? (
          <div>
            {Array.from({ length: 4 }).map((_, i) => (
              <TodoRowSkeleton key={i} />
            ))}
          </div>
        ) : isError ? (
          <ErrorState description={error?.message} onRetry={() => refetch()} />
        ) : todos.length === 0 ? (
          <EmptyState
            title="No todos match your filters"
            description="Try clearing the search or filters, or create a new todo."
            action={
              <Button variant="outline" size="sm" onClick={() => handleFiltersChange(DEFAULT_FILTERS)}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <div>
            <AnimatePresence initial={false}>
              {todos.map((todo) => (
                <TodoCard
                  key={todo.id}
                  todo={todo}
                  onToggleComplete={handleToggleComplete}
                  onDelete={setPendingDelete}
                />
              ))}
            </AnimatePresence>
          </div>
        )}

        {!isLoading && !isError && todos.length > 0 && (
          <div className="px-4">
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        )}
      </Card>

      <ConfirmDeleteDialog
        isOpen={Boolean(pendingDelete)}
        itemLabel={pendingDelete?.title ?? 'this todo'}
        isDeleting={deleteTodo.isPending}
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
