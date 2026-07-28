import { format, isToday, isPast, parseISO } from 'date-fns';

/** Formats an ISO date string for display, e.g. "Jul 26, 2026". */
export function formatDate(iso: string): string {
  return format(parseISO(iso), 'MMM d, yyyy');
}

/** Formats an ISO date string for display with time, e.g. "Jul 26, 2026 · 3:45 PM". */
export function formatDateTime(iso: string): string {
  return format(parseISO(iso), "MMM d, yyyy '·' h:mm a");
}

/** True if the given ISO date string falls on today's calendar date. */
export function isDueToday(iso: string): boolean {
  return isToday(parseISO(iso));
}

/** True if the given ISO date string is strictly before now (and not today). */
export function isOverdue(iso: string): boolean {
  const date = parseISO(iso);
  return isPast(date) && !isToday(date);
}

/** Returns an ISO string for "now", used when stamping created/updated dates. */
export function nowIso(): string {
  return new Date().toISOString();
}
