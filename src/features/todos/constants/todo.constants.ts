import type { TodoCategory, TodoPriority, TodoStatus } from '../types/todo.types';
import type { BadgeProps } from '@/shared/components/ui/Badge';

export const STATUS_META: Record<TodoStatus, { label: string; badge: BadgeProps['variant'] }> = {
  pending: { label: 'Pending', badge: 'neutral' },
  in_progress: { label: 'In Progress', badge: 'amber' },
  completed: { label: 'Completed', badge: 'signal' },
};

export const PRIORITY_META: Record<TodoPriority, { label: string; badge: BadgeProps['variant'] }> = {
  low: { label: 'Low', badge: 'neutral' },
  medium: { label: 'Medium', badge: 'amber' },
  high: { label: 'High', badge: 'ember' },
};

export const CATEGORY_META: Record<TodoCategory, { label: string }> = {
  work: { label: 'Work' },
  personal: { label: 'Personal' },
  shopping: { label: 'Shopping' },
  health: { label: 'Health' },
  learning: { label: 'Learning' },
};

export const STATUS_OPTIONS = Object.entries(STATUS_META).map(([value, meta]) => ({
  value,
  label: meta.label,
}));
export const PRIORITY_OPTIONS = Object.entries(PRIORITY_META).map(([value, meta]) => ({
  value,
  label: meta.label,
}));
export const CATEGORY_OPTIONS = Object.entries(CATEGORY_META).map(([value, meta]) => ({
  value,
  label: meta.label,
}));
