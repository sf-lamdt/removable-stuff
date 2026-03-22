/**
 * CONTROLLER — SSO Login (SC-01-01 / API-01-01)
 *
 * Flow:
 *   1. loginWithRole(samlResponse) → POST { saml_response }
 *   2. On 409 ERR_MAX_SESSIONS → auto-retry with { saml_response, force: true }
 *   3. On success → store user + tokens → router.push(redirect_url)
 */

import { ref, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useErrorHandler } from '@/common/composables/useErrorHandler'
import { STORAGE_KEYS } from '@/common/const/constants'
import { isAppError, isCancelledError } from '@/common/errors/error.types'
import createSsoLoginRepository from '@/api/auth/sso-login/repository'
import createSsoLoginUseCase from '../usecases/sso-login.usecase'

export const useLoginController = () => {
  const router = useRouter()
  const userStore = useUserStore()
  const { handleError } = useErrorHandler()

  const ssoLoginRepository = createSsoLoginRepository()
  const ssoLoginUseCase = createSsoLoginUseCase(ssoLoginRepository)

  let abortController: AbortController | null = null

  const isLoading = ref(false)
  const errorMessage = ref<string | null>(null)

  const loginWithRole = async (samlResponse: string): Promise<void> => {
    errorMessage.value = null
    isLoading.value = true

    abortController?.abort()
    abortController = new AbortController()

    try {
      // Step 1: initial attempt
      const params = { saml_response: samlResponse, force: true }

      try {
        const { user, auth } = await ssoLoginUseCase.execute(params)
        applySession(user, auth)
        return
      } catch (err) {
        // 409 ERR_MAX_SESSIONS → auto force
        if (isAppError(err) && err.statusCode === 409) {
          const { user, auth } = await ssoLoginUseCase.execute({ ...params, force: true })
          applySession(user, auth)
          return
        }
        throw err
      }
    } catch (err) {
      if (isCancelledError(err)) return
      const appError = handleError(err, { silent: true })
      errorMessage.value = appError.message
    } finally {
      isLoading.value = false
    }
  }

  function applySession(
    user: Awaited<ReturnType<typeof ssoLoginUseCase.execute>>['user'],
    auth: Awaited<ReturnType<typeof ssoLoginUseCase.execute>>['auth']
  ) {
    userStore.setUserData(user)
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, auth.accessToken)
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, auth.refreshToken)
    router.push(user.redirectTo)
  }

  onBeforeUnmount(() => {
    abortController?.abort()
    abortController = null
  })

  return {
    isLoading,
    errorMessage,
    loginWithRole
  }
}
