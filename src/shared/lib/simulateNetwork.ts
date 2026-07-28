/**
 * Simulates real-world network latency (and, rarely, a failure) so the
 * dummy Repository layer behaves like a real REST API. This is what lets the
 * app be swapped over to Axios later with zero changes to Services, Query
 * hooks, or UI components — they already handle async timing and errors.
 */
export async function simulateNetwork<T>(
  result: T,
  { delayMs = 400, failRate = 0 }: { delayMs?: number; failRate?: number } = {},
): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, delayMs));

  if (failRate > 0 && Math.random() < failRate) {
    throw new Error('Simulated network error. Please try again.');
  }

  return result;
}

/** Generates a reasonably unique id for dummy-data records (todos, etc). */
export function generateId(prefix = 'id'): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
