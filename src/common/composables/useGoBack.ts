/**
 * Composable for handling "戻る" (Back) button navigation
 * Automatically detects previous screen and navigates back
 * Falls back to dashboard if no history available
 */
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { Router } from 'vue-router'

/**
 * Helper function that can be used in controllers or anywhere else
 * @param router - Router instance
 * @param fallbackRoute - Optional fallback route name (defaults to DASHBOARD)
 */
export function goBackHelper(router: Router, fallbackRoute: string = ROUTE_NAMES.DASHBOARD) {
  // Check if there's history to go back to
  // window.history.length > 1 means there's a previous page in the session
  if (window.history.length > 1) {
    // Use router.back() to go to the previous page in browser history
    router.back()
  } else {
    // No history available, fallback to specified route (default: dashboard)
    router.push({ name: fallbackRoute })
  }
}

/**
 * Returns a function that navigates back to the previous screen
 * If no history is available (e.g., user entered URL directly), falls back to dashboard
 * @param fallbackRoute - Optional fallback route name (defaults to DASHBOARD)
 * @returns Function to navigate back
 */
export function useGoBack(fallbackRoute: string = ROUTE_NAMES.DASHBOARD) {
  const router = useRouter()

  const goBack = () => {
    goBackHelper(router, fallbackRoute)
  }

  return { goBack }
}
