/**
 * CONTROLLER — Logout (API-01-02)
 *
 * Flow:
 *   1. Call POST /api/v1/auth/logout (invalidate server session)
 *   2. Always clear local auth state — even if API call fails
 *   3. Redirect to login page
 *
 * "Always clear" rationale: API-01-02 §5.3 — logout is idempotent.
 * A network failure should not leave the user stuck in an authenticated state.
 */

import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { STORAGE_KEYS } from '@/common/const/constants'
import { ROUTE_NAMES } from '@/common/const/routes'
import { clearApiAuthToken } from '@/config/api'
import createLogoutRepository from '@/api/auth/logout/repository'
import createLogoutUseCase from '../usecases/logout.usecase'

export const useLogoutController = () => {
  const router = useRouter()
  const userStore = useUserStore()

  const logoutRepository = createLogoutRepository()
  const logoutUseCase = createLogoutUseCase(logoutRepository)

  const isLoading = ref(false)

  const doLogout = async (): Promise<void> => {
    isLoading.value = true

    try {
      await logoutUseCase.execute()
    } catch {
      // API failure — proceed with local cleanup anyway (graceful logout)
    } finally {
      // Clear auth state in order: store → localStorage → Axios header → router
      userStore.clearUserData()
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN)
      clearApiAuthToken()

      isLoading.value = false
      router.push({ name: ROUTE_NAMES.AUTH_LOGIN })
    }
  }

  return {
    isLoading,
    doLogout
  }
}
