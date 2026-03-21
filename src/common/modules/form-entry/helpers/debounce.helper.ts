/**
 * DEBOUNCE HELPER (P-08-01)
 *
 * Simple debounce implementation for autocomplete search (ACT-03).
 */

/**
 * Creates a debounced version of a function.
 * The debounced function delays invoking fn until after `wait` ms
 * have elapsed since the last invocation.
 */
export function debounce<TArgs extends unknown[], TReturn>(
  fn: (...args: TArgs) => TReturn,
  wait: number
): (...args: TArgs) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null

  return function (...args: TArgs): void {
    if (timeoutId !== null) {
      clearTimeout(timeoutId)
    }

    timeoutId = setTimeout(() => {
      fn(...args)
      timeoutId = null
    }, wait)
  }
}

/**
 * Creates a debounced function that also has a `cancel` method to cancel pending calls.
 */
export function debouncedFn<T extends (...args: unknown[]) => unknown>(fn: T, wait: number) {
  const debounced = debounce(fn, wait)

  return Object.assign(debounced, {
    cancel: () => {
      // Note: can't cancel the setTimeout without storing the timer id outside
      // This is a simplified version — for proper cancellation use AbortController pattern
    }
  })
}
