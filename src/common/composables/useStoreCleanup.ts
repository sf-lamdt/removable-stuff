/**
 * Composable — Pinia store lifecycle cleanup
 *
 * Solves two critical issues with Pinia setup stores used as controllers:
 *   1. State persists globally — stale data visible when re-entering a route
 *   2. In-flight API requests not cancelled — race conditions & memory leaks
 *
 * How it works:
 *   - onBeforeUnmount → calls store.abort() (if exposed) to cancel requests
 *   - onBeforeUnmount → calls store.$dispose() to remove store from Pinia
 *   - Next time the store is used, Pinia re-runs the setup function → fresh state
 *
 * Usage in a View component:
 *   <script setup lang="ts">
 *   import { useStoreCleanup } from '@/common/composables/useStoreCleanup'
 *   import { useProjectListController } from '../controller/controller'
 *
 *   const store = useProjectListController()
 *   useStoreCleanup(store)
 *   </script>
 *
 * Requirements for the controller store:
 *   - Use useAbortController() and return { abort } from defineStore setup
 *   - If the store does NOT expose abort(), only state reset is performed
 */

import { onBeforeUnmount } from 'vue'
import type { StoreGeneric } from 'pinia'

interface CleanableStore extends StoreGeneric {
  abort?: () => void
}

export function useStoreCleanup(store: CleanableStore) {
  onBeforeUnmount(() => {
    store.abort?.()
    store.$dispose()
  })
}
