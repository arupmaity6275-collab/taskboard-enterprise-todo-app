/**
 * Common, cross-cutting types used across the entire application.
 * Feature-specific types live in `features/<feature>/types` instead.
 */

/** Generic wrapper mimicking a REST API envelope, so the UI never has to change
 *  when the Repository swaps from dummy data to a real Axios client. */
export interface ApiResult<T> {
  data: T;
  success: boolean;
  message?: string;
}

/** Standard shape for a paginated list response. */
export interface PaginatedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

/** Parameters accepted by any paginated list query. */
export interface PaginationParams {
  page: number;
  pageSize: number;
}

/** Generic sort direction used by table/list sorting controls. */
export type SortDirection = 'asc' | 'desc';

export interface SortParams<TField extends string = string> {
  field: TField;
  direction: SortDirection;
}

/** Discriminated union representing the lifecycle of any async UI state.
 *  Prefer this over separate isLoading/isError booleans when a component
 *  needs to render mutually-exclusive states. */
export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';
