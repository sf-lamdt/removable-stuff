/**
 * CONTROLLER (Vue Composable)
 *
 * Orchestrates the login feature and bridges the usecase layer with Vue.
 * Implemented as a plain composable — state is scoped to the component
 * that calls it (LoginView), not global. Pinia store is used only for
 * data that needs to be shared app-wide (user identity).
 *
 * Responsibilities:
 * - Manage local reactive state: form, isLoading, errorMessage, validationMessage
 * - Wire dependencies: repository → usecase
 * - Run form validation before calling usecase
 * - Apply side effects after success: store → localStorage → router
 * - Expose state and handlers to the view
 *
 * This is the ONLY layer allowed to use:
 * - Pinia stores (useUserStore)
 * - localStorage / sessionStorage
 * - Vue Router (useRouter)
 * - Vue reactivity (ref)
 *
 * RULE: View calls controller methods and reads controller state only.
 * View must have zero knowledge of repositories, usecases, or HTTP.
 *
 * [AI AGENT] When generating a new module:
 * 1. Export a composable named useXxxController()
 * 2. Wire deps inside the composable body — not at module scope
 * 3. Import and call validation functions from validation/xxx.validation.ts
 * 4. Expose: handler(s), isLoading, errorMessage, validationMessage, form
 * 5. Side effects order: store update → localStorage → router.push
 * 6. Use isHttpError(err) to narrow error type in catch block
 * 7. Always reset isLoading in finally block
 * 8. For dev/demo mock login, import useMockLogin from ./login.mock.ts
 */

import { ref, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useErrorHandler } from '@/common/composables/useErrorHandler'
import { STORAGE_KEYS } from '@/common/const/constants'
import createLoginRepository from '@/api/auth/login/repository'
import createLoginUseCase from '../usecases/login.usecase'
import { validateLoginForm } from '../validation/login.validation'
import type { LoginParams } from '@/api/auth/login/types'
import { isCancelledError } from '@/common/errors/error.types'

export const useLoginController = () => {
  const router = useRouter()
  const userStore = useUserStore()

  const { handleError } = useErrorHandler()

  // Wire dependencies inside composable — ensures correct Vue context
  const loginRepository = createLoginRepository()
  const loginUseCase = createLoginUseCase(loginRepository)

  // AbortController — cancel in-flight request on component unmount
  let abortController: AbortController | null = null

  // --- Reactive state ---
  const form = ref<LoginParams>({ email: '', password: '' })
  const isLoading = ref(false)
  const errorMessage = ref<string | null>(null)
  const validationMessage = ref<string | null>(null)

  // --- Handlers ---
  const doLogin = async (): Promise<void> => {
    errorMessage.value = null

    // Validate before hitting the API
    const validationError = validateLoginForm(form.value.email, form.value.password)
    if (validationError) {
      validationMessage.value = validationError
      return
    }
    validationMessage.value = null

    isLoading.value = true
    abortController?.abort()
    abortController = new AbortController()

    try {
      const { user, auth } = await loginUseCase.execute(form.value, abortController.signal)

      // 1. Update Pinia store with user identity
      userStore.setUserData(user)

      // 2. Persist session credentials
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, auth.accessToken)
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, auth.refreshToken)

      // 3. Navigate using API-driven redirect — do not hardcode route here
      router.push(user.redirectTo)
    } catch (err) {
      if (isCancelledError(err)) return
      const appError = handleError(err, { silent: true })
      errorMessage.value = appError.message
    } finally {
      isLoading.value = false
    }
  }

  onBeforeUnmount(() => {
    abortController?.abort()
    abortController = null
  })

  return {
    form,
    isLoading,
    errorMessage,
    validationMessage,
    doLogin
  }
}