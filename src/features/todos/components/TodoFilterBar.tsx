import { ArrowDownWideNarrow, ArrowUpWideNarrow } from 'lucide-react';
import { SearchBar } from '@/shared/components/ui/SearchBar';
import { Select } from '@/shared/components/ui/Select';
import { Button } from '@/shared/components/ui/Button';
import { CATEGORY_OPTIONS, PRIORITY_OPTIONS, STATUS_OPTIONS } from '../constants/todo.constants';
import type { TodoFilters, TodoSortField } from '../types/todo.types';
import type { SortDirection } from '@/shared/types/common.types';

export interface TodoFilterBarProps {
  filters: TodoFilters;
  onFiltersChange: (filters: TodoFilters) => void;
  sort: { field: TodoSortField; direction: SortDirection };
  onSortChange: (sort: { field: TodoSortField; direction: SortDirection }) => void;
}

const SORT_FIELD_OPTIONS: { value: TodoSortField; label: string }[] = [
  { value: 'dueDate', label: 'Due date' },
  { value: 'priority', label: 'Priority' },
  { value: 'createdAt', label: 'Created date' },
];

export function TodoFilterBar({ filters, onFiltersChange, sort, onSortChange }: TodoFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-ink-100 p-4 md:flex-row md:items-center">
      <SearchBar
        value={filters.search}
        onChange={(search) => onFiltersChange({ ...filters, search })}
      />

      <div className="flex flex-wrap gap-2">
        <Select
          aria-label="Filter by status"
          className="w-36"
          value={filters.status}
          options={[{ value: 'all', label: 'All statuses' }, ...STATUS_OPTIONS]}
          onChange={(e) =>
            onFiltersChange({ ...filters, status: e.target.value as TodoFilters['status'] })
          }
        />

        <Select
          aria-label="Filter by priority"
          className="w-36"
          value={filters.priority}
          options={[{ value: 'all', label: 'All priorities' }, ...PRIORITY_OPTIONS]}
          onChange={(e) =>
            onFiltersChange({ ...filters, priority: e.target.value as TodoFilters['priority'] })
          }
        />

        <Select
          aria-label="Filter by category"
          className="w-36"
          value={filters.category}
          options={[{ value: 'all', label: 'All categories' }, ...CATEGORY_OPTIONS]}
          onChange={(e) =>
            onFiltersChange({ ...filters, category: e.target.value as TodoFilters['category'] })
          }
        />

        <Select
          aria-label="Sort by"
          className="w-36"
          value={sort.field}
          options={SORT_FIELD_OPTIONS}
          onChange={(e) => onSortChange({ ...sort, field: e.target.value as TodoSortField })}
        />

        <Button
          variant="outline"
          size="md"
          aria-label="Toggle sort direction"
          onClick={() =>
            onSortChange({ ...sort, direction: sort.direction === 'asc' ? 'desc' : 'asc' })
          }
        >
          {sort.direction === 'asc' ? (
            <ArrowUpWideNarrow className="h-4 w-4" />
          ) : (
            <ArrowDownWideNarrow className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  );
}
