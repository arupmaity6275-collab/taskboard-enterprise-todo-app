import { z } from 'zod';

export const todoStatusEnum = z.enum(['pending', 'in_progress', 'completed']);
export const todoPriorityEnum = z.enum(['low', 'medium', 'high']);
export const todoCategoryEnum = z.enum(['work', 'personal', 'shopping', 'health', 'learning']);

export const todoFormSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(120, 'Title must be under 120 characters'),
  description: z.string().max(1000, 'Description must be under 1000 characters'),
  priority: todoPriorityEnum,
  status: todoStatusEnum,
  category: todoCategoryEnum,
  dueDate: z.string().min(1, 'Due date is required'),
});

export type TodoFormValues = z.infer<typeof todoFormSchema>;
