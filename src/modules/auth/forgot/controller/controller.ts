import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'
import createForgotPasswordRepository from '../repository/repository'
import createForgotPasswordUseCase from '../usecases/forgot-password.usecase'
import type { ForgotPasswordPayload } from '../entities/entities'
import type { ForgotPasswordRepository } from '../repository/repository.interface'
import type { HttpError } from '@/common/network/types'

export interface ForgotPasswordController {
  form: Ref<ForgotPasswordPayload>
  isLoading: Ref<boolean>
  successMessage: Ref<string | null>
  errorMessage: Ref<string | null>
  validationMessage: Ref<string | null>
  validateEmail: () => void
  send: () => Promise<void>
}

interface ForgotPasswordControllerDeps {
  repository?: ForgotPasswordRepository
}

const createForgotPasswordControllerStore = (deps: ForgotPasswordControllerDeps = {}) =>
  defineStore('forgotPasswordController', (): ForgotPasswordController => {
    const repository = deps.repository ?? createForgotPasswordRepository()
    const useCase = createForgotPasswordUseCase(repository)

    const form = ref<ForgotPasswordPayload>({
      email: ''
    })
    const isLoading = ref(false)
    const successMessage = ref<string | null>(null)
    const errorMessage = ref<string | null>(null)
    const validationMessage = ref<string | null>(null)

    const validateEmail = () => {
      if (!form.value.email) {
        validationMessage.value = 'Email is required.'
      } else {
        validationMessage.value = null
      }
    }

    const send = async () => {
      validationMessage.value = null
      errorMessage.value = null
      successMessage.value = null
      validateEmail()
      if (validationMessage.value) return

      isLoading.value = true
      try {
        const response = await useCase.execute(form.value)
        successMessage.value = response.message || 'If the email exists, reset link has been sent.'
      } catch (e) {
        const err = e as HttpError
        errorMessage.value = err.message || 'Cannot send reset request. Please try again later.'
        console.error('Forgot password error', e)
      } finally {
        isLoading.value = false
      }
    }

    return {
      form,
      isLoading,
      successMessage,
      errorMessage,
      validationMessage,
      validateEmail,
      send
    }
  })

export const useForgotPasswordController = createForgotPasswordControllerStore()
export const createForgotPasswordControllerWithDeps = createForgotPasswordControllerStore
