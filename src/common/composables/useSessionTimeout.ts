/**
 * Composable — Session Timeout Management
 *
 * Tracks user activity and handles token refresh / session timeout.
 *
 * Logic (per SDD P-08-00 ACT-02):
 * - Silent token refresh (API-01-03) every 25 min to stay ahead of 30-min server timeout
 * - If refresh returns 401:
 *   - ERR_SESSION_EXPIRED (code: "ERR_SESSION_EXPIRED") → show timeout modal
 *   - ERR_REFRESH_TOKEN_REUSED → replay attack → invalidate all sessions + redirect
 *   - ERR_REFRESH_TOKEN_INVALID → token expired/revoked → redirect
 *   - 403 ERR_USER_INACTIVATED → user deactivated → redirect with message
 * - If user goes 30 min without activity, the next API call returns 401 → handled by global error interceptor
 *
 * Usage:
 *   const { start, stop, markActivity } = useSessionTimeout({ onTimeout, onTokenRefresh, onReplayAttack })
 *   start()
 *   // on unmount: stop()
 */

import { onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { isMockEnabled } from '@/common/utils/mock'
import { STORAGE_KEYS } from '@/common/const/constants'
import { ROUTE_NAMES } from '@/common/const/routes'
import createRefreshTokenRepository from '@/api/auth/refresh/repository'
import createRefreshTokenUseCase from '@/common/modules/app-shell/usecases/refresh-token.usecase'
import type { RefreshTokenRepository } from '@/api/auth/refresh/repository'

// 30 min = 1800000ms. Refresh at 25 min to proactively stay ahead.
const REFRESH_INTERVAL_MS = 25 * 60 * 1000 // 25 minutes

// Error codes from API-01-03
const ERR_SESSION_EXPIRED = 'ERR_SESSION_EXPIRED'
const ERR_REFRESH_TOKEN_REUSED = 'ERR_REFRESH_TOKEN_REUSED'
const ERR_REFRESH_TOKEN_INVALID = 'ERR_REFRESH_TOKEN_INVALID'
const ERR_USER_INACTIVATED = 'ERR_USER_INACTIVATED'

interface UseSessionTimeoutOptions {
  /** Called when server confirms 30+ min inactivity (ERR_SESSION_EXPIRED) */
  onTimeout: () => void
  /** Called after successful silent token refresh */
  onTokenRefresh?: () => void
  /** Called on replay attack detected (ERR_REFRESH_TOKEN_REUSED) */
  onReplayAttack?: () => void
  /** Refresh repository (injected for testing) */
  refreshRepo?: RefreshTokenRepository
}

interface UseSessionTimeoutReturn {
  /** Start tracking activity and periodic refresh */
  start: () => void
  /** Stop tracking permanently (e.g., on logout) */
  stop: () => void
  /**
   * Mark user as active — resets the inactivity clock.
   * Call on: click, keydown, scroll, touchstart, navigation.
   */
  markActivity: () => void
}

// Axios error response shape for refresh token errors
interface RefreshErrorResponse {
  code?: string
  error?: string
  message?: string
}

export function useSessionTimeout(options: UseSessionTimeoutOptions) {
  const { onTimeout, onTokenRefresh, onReplayAttack } = options

  const router = useRouter()

  // Repository (default or injected)
  const refreshRepo = options.refreshRepo ?? createRefreshTokenRepository()
  const refreshUseCase = createRefreshTokenUseCase(refreshRepo)

  let refreshTimer: ReturnType<typeof setInterval> | null = null
  let activityTimer: ReturnType<typeof setInterval> | null = null
  let lastActivity = Date.now()
  let isActive = false

  // ─── Activity tracking ────────────────────────────────────────────────

  /** Reset inactivity timer on any user interaction */
  const markActivity = () => {
    lastActivity = Date.now()
  }

  // ─── Event listeners ─────────────────────────────────────────────────

  function attachActivityListeners() {
    const events = ['click', 'keydown', 'scroll', 'touchstart', 'mousemove']
    events.forEach((event) => {
      document.addEventListener(event, markActivity, { passive: true })
    })
  }

  function detachActivityListeners() {
    const events = ['click', 'keydown', 'scroll', 'touchstart', 'mousemove']
    events.forEach((event) => {
      document.removeEventListener(event, markActivity)
    })
  }

  // ─── Token refresh ─────────────────────────────────────────────────

  /**
   * Attempt silent token refresh.
   * Returns true if refresh succeeded, false if it failed.
   */
  async function attemptSilentRefresh(): Promise<boolean> {
    if (isMockEnabled()) {
      // In mock mode, simulate successful refresh
      onTokenRefresh?.()
      return true
    }

    try {
      await refreshUseCase.execute()
      onTokenRefresh?.()
      return true
    } catch (err: unknown) {
      // Check if it's an API error with a known error code
      const error = err as { code?: string; message?: string; status?: number }

      if (error.status === 401 || error.status === 403) {
        // Extract error code from response data
        const errorResponse = (err as { response?: RefreshErrorResponse }).response
        const errorCode = errorResponse?.code ?? error.code

        if (errorCode === ERR_SESSION_EXPIRED) {
          // Server confirmed 30+ min inactivity
          onTimeout()
          return false
        }

        if (errorCode === ERR_REFRESH_TOKEN_REUSED) {
          // Replay attack — all sessions must be invalidated
          invalidateAllSessions()
          onReplayAttack?.()
          return false
        }

        if (
          errorCode === ERR_REFRESH_TOKEN_INVALID ||
          errorCode === ERR_USER_INACTIVATED
        ) {
          // Token expired, revoked, or user deactivated
          if (errorCode === ERR_USER_INACTIVATED) {
            router.push({
              name: ROUTE_NAMES.AUTH_LOGIN,
              query: { reason: 'inactive' }
            })
          } else {
            router.push({ name: ROUTE_NAMES.AUTH_LOGIN })
          }
          return false
        }

        // Unknown 401/403 — treat as session expired
        onTimeout()
        return false
      }

      // Network error or other — don't interrupt user, try again later
      return false
    }
  }

  // ─── Session invalidation ───────────────────────────────────────────

  function invalidateAllSessions() {
    // Clear all auth state
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN)
    localStorage.removeItem(STORAGE_KEYS.USER)
    sessionStorage.clear()
    // Note: clearApiAuthToken() from @/config/api is called by the logout handler
    router.push({ name: ROUTE_NAMES.AUTH_LOGIN })
  }

  // ─── Lifecycle ──────────────────────────────────────────────────────

  /**
   * Start tracking user activity and periodic token refresh.
   * - Sets up activity event listeners
   * - Schedules periodic silent token refresh every 25 min
   */
  function start() {
    if (isActive) return
    isActive = true
    lastActivity = Date.now()

    attachActivityListeners()

    // Refresh token proactively every 25 minutes
    refreshTimer = setInterval(async () => {
      // Only refresh if there has been activity in the last 25 min
      if (Date.now() - lastActivity < REFRESH_INTERVAL_MS) {
        await attemptSilentRefresh()
      }
    }, REFRESH_INTERVAL_MS)

    // Also check periodically if user has been idle too long
    // (this catches the case where the user tab is open but inactive)
    activityTimer = setInterval(() => {
      const idleMs = Date.now() - lastActivity
      if (idleMs >= 30 * 60 * 1000) {
        // 30 min idle — show timeout on next action (handled by API 401 response)
        // Just ensure we don't try to refresh when truly expired
      }
    }, 60 * 1000) // check every minute
  }

  /**
   * Stop tracking permanently (call on logout or unmount).
   */
  function stop() {
    if (!isActive) return
    isActive = false

    if (refreshTimer !== null) {
      clearInterval(refreshTimer)
      refreshTimer = null
    }

    if (activityTimer !== null) {
      clearInterval(activityTimer)
      activityTimer = null
    }

    detachActivityListeners()
  }

  // Auto-cleanup on component unmount
  onBeforeUnmount(() => {
    stop()
  })

  return {
    start,
    stop,
    markActivity
  }
}
