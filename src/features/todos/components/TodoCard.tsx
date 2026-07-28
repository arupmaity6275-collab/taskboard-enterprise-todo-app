import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Pencil, Trash2 } from 'lucide-react';
import { Badge } from '@/shared/components/ui/Badge';
import { Button, buttonVariants } from '@/shared/components/ui/Button';
import { formatDate, isOverdue } from '@/shared/utils/date.utils';
import { ROUTES } from '@/app/constants/routes.constants';
import { CATEGORY_META, PRIORITY_META, STATUS_META } from '../constants/todo.constants';
import type { Todo } from '../types/todo.types';
import { cn } from '@/shared/lib/cn';

export interface TodoCardProps {
  todo: Todo;
  onToggleComplete: (todo: Todo) => void;
  onDelete: (todo: Todo) => void;
}

export function TodoCard({ todo, onToggleComplete, onDelete }: TodoCardProps) {
  const overdue = todo.status !== 'completed' && isOverdue(todo.dueDate);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18 }}
      whileHover={{ y: -2 }}
      className="group flex items-start gap-4 border-b border-ink-100 px-4 py-4 transition-colors hover:bg-ink-50/60"
    >
      <button
        onClick={() => onToggleComplete(todo)}
        aria-label={todo.status === 'completed' ? 'Mark as pending' : 'Mark as completed'}
        className={cn(
          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
          todo.status === 'completed'
            ? 'border-signal bg-signal text-white'
            : 'border-ink-300 hover:border-signal',
        )}
      >
        {todo.status === 'completed' && (
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
            <path d="M2 6l2.5 2.5L10 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        <Link to={ROUTES.TODO_DETAILS(todo.id)} className="block">
          <p
            className={cn(
              'truncate font-medium text-ink-900',
              todo.status === 'completed' && 'text-ink-400 line-through',
            )}
          >
            {todo.title}
          </p>
          {todo.description && (
            <p className="mt-0.5 truncate text-sm text-ink-500">{todo.description}</p>
          )}
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge variant={STATUS_META[todo.status].badge}>{STATUS_META[todo.status].label}</Badge>
          <Badge variant={PRIORITY_META[todo.priority].badge}>{PRIORITY_META[todo.priority].label}</Badge>
          <Badge variant="neutral">{CATEGORY_META[todo.category].label}</Badge>
          <span
            className={cn(
              'flex items-center gap-1 text-xs',
              overdue ? 'font-medium text-ember' : 'text-ink-400',
            )}
          >
            <Calendar className="h-3 w-3" />
            {formatDate(todo.dueDate)}
            {overdue && ' · overdue'}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        <Link
          to={ROUTES.TODO_EDIT(todo.id)}
          aria-label="Edit todo"
          className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }))}
        >
          <Pencil className="h-4 w-4" />
        </Link>
        <Button variant="ghost" size="icon" onClick={() => onDelete(todo)} aria-label="Delete todo">
          <Trash2 className="h-4 w-4 text-ember" />
        </Button>
      </div>
    </motion.div>
  );
}
