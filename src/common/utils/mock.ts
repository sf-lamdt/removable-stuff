/**
 * Mock utility
 *
 * Checks VITE_USE_MOCK env flag to switch between real and mock repositories.
 * Set VITE_USE_MOCK=true in .env to enable mock mode.
 */

export const isMockEnabled = (): boolean =>
  import.meta.env.VITE_USE_MOCK === 'true'

/**
 * Helper to simulate async API delay in mock mode.
 * Default 300ms to mimic network latency.
 */
export const mockDelay = (ms = 300): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms))
