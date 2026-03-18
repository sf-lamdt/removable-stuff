/**
 * Composable — AbortController lifecycle manager
 *
 * Provides a signal factory that automatically cancels the previous
 * in-flight request before creating a new one (race-condition safe).
 *
 * Works in both plain composables and Pinia setup stores.
 *
 * Usage inside a controller:
 *   const { getSignal, abort } = useAbortController()
 *
 *   async function load() {
 *     const signal = getSignal()           // cancels previous call
 *     await useCase.execute(params, signal)
 *   }
 *
 *   return { load, abort }                 // expose abort for cleanup
 */

export function useAbortController() {
  let controller: AbortController | null = null

  /**
   * Cancel the current request (if any) and create a fresh signal.
   * Call this at the START of every async action that hits the network.
   */
  function getSignal(): AbortSignal {
    controller?.abort()
    controller = new AbortController()
    return controller.signal
  }

  /**
   * Cancel any in-flight request without creating a new signal.
   * Call this on cleanup / unmount.
   */
  function abort() {
    controller?.abort()
    controller = null
  }

  return { getSignal, abort }
}
