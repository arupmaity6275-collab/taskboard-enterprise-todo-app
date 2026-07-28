export type TodoStatus = 'pending' | 'in_progress' | 'completed';
export type TodoPriority = 'low' | 'medium' | 'high';
export type TodoCategory = 'work' | 'personal' | 'shopping' | 'health' | 'learning';

export interface Todo {
  id: string;
  title: string;
  description: string;
  priority: TodoPriority;
  status: TodoStatus;
  category: TodoCategory;
  dueDate: string; // ISO date string
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

/** Payload accepted when creating a todo — server assigns id/timestamps. */
export type CreateTodoPayload = Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>;

/** Payload accepted when updating a todo — all fields optional (PATCH-style). */
export type UpdateTodoPayload = Partial<CreateTodoPayload>;

export interface TodoFilters {
  search: string;
  status: TodoStatus | 'all';
  priority: TodoPriority | 'all';
  category: TodoCategory | 'all';
}

export type TodoSortField = 'dueDate' | 'priority' | 'createdAt';

export interface TodoStats {
  total: number;
  completed: number;
  pending: number;
  dueToday: number;
}
