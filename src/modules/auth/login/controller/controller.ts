import { ref, type Ref } from 'vue'
import { defineStore } from 'pinia'
import createLoginRepository from '../repository/repository'
import createLoginUseCase from '../usecases/login.usecase'
import type { LoginPayload, RoleOption } from '../entities/entities'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { HttpError } from '@/common/network/types'
import type { LoginRepository } from '../repository/repository.interface'
import { ROLES, STORAGE_KEYS } from '@/common/const/constants'
import type { User } from '@/common/entities/user.entities'

interface LoginController {
  form: Ref<LoginPayload>
  isLoading: Ref<boolean>
  errorMessage: Ref<string | null>
  validationMessage: Ref<string | null>
  validateEmail: () => void
  validatePassword: () => void
  doLogin: () => Promise<void>
  roles: Ref<RoleOption[]>
  loginAsRole: (routeName: string, roleText: string) => void
}

interface LoginControllerDeps {
  loginRepository?: LoginRepository
}

const createLoginControllerStore = (deps: LoginControllerDeps = {}) =>
  defineStore('loginController', (): LoginController => {
    const loginRepository = deps.loginRepository ?? createLoginRepository()
    const loginUseCase = createLoginUseCase(loginRepository)

    const router = useRouter()

    const form = ref<LoginPayload>({
      email: '',
      password: ''
    })
    const isLoading = ref(false)
    const errorMessage = ref<string | null>(null)
    const validationMessage = ref<string | null>(null)

    const roles = ref<RoleOption[]>([
      {
        text: '工事担当者 (Construction Person in Charge)',
        route: ROUTE_NAMES.DASHBOARD,
        color: 'primary'
      },
      { text: '工事責任者 (Construction Manager)', route: ROUTE_NAMES.DASHBOARD, color: 'primary' },
      { text: '承認者 (Approver)', route: ROUTE_NAMES.DASHBOARD, color: 'primary' },
      { text: '工事安全 (Safety Officer)', route: ROUTE_NAMES.DASHBOARD, color: 'primary' },
      { text: '総務 (General Affairs)', route: ROUTE_NAMES.DASHBOARD, color: 'primary' },
      { text: '管理者 (Administrator)', route: ROUTE_NAMES.DASHBOARD, color: 'secondary' }
    ])

    const validateEmail = (): string | null => {
      if (!form.value.email) {
        return 'Email is required.'
      }

      return null
    }

    const validatePassword = (): string | null => {
      if (!form.value.password) {
        return 'Password is required.'
      }

      return null
    }

    const doLogin = async () => {
      errorMessage.value = null

      // Collect field-level validation messages and show combined message
      const emailErr = validateEmail()
      const passwordErr = validatePassword()
      const combined = [emailErr, passwordErr].filter(Boolean).join(' ')

      if (combined) {
        validationMessage.value = combined
        return
      }

      // Clear previous validation message
      validationMessage.value = null

      isLoading.value = true

      try {
        await loginUseCase.execute(form.value)

        router.push({ name: ROUTE_NAMES.DASHBOARD })
      } catch (e) {
        const err = e as HttpError
        errorMessage.value =
          err.message || 'Login failed. Please check your credentials and try again.'
        console.error('Login error', e)
      } finally {
        isLoading.value = false
      }
    }

    const loginAsRole = (routeName: string, roleText: string) => {
      // toDo remove later: Handle role-based mock login for demo environment only

      const roleUserConfigs: Array<{ keyword: string; user: User }> = [
        {
          keyword: ROLES.INPUT_USER,
          user: {
            id: 1,
            email: 'yamada@example.com',
            fullName: '山田太郎',
            roles: ['INPUT_USER'],
            phone: '03-1234-5678'
          }
        },
        {
          keyword: ROLES.CONSTRUCTION_MANAGER,
          user: {
            id: 2,
            email: 'sato@example.com',
            fullName: '佐藤次郎',
            roles: ['CONSTRUCTION_MANAGER'],
            phone: '03-6984-5678'
          }
        },
        {
          keyword: ROLES.APPROVER,
          user: {
            id: 3,
            email: 'tanaka@example.com',
            fullName: '田中部長',
            roles: ['APPROVER'],
            phone: '03-1234-5697'
          }
        },
        {
          keyword: ROLES.OFFICER,
          user: {
            id: 4,
            email: 'safety@example.com',
            fullName: '工事安全推進課',
            roles: ['OFFICER'],
            phone: '03-8974-5678'
          }
        },
        {
          keyword: ROLES.AFFAIRS,
          user: {
            id: 5,
            email: 'affairs@example.com',
            fullName: '総務課',
            roles: ['AFFAIRS'],
            phone: '03-7854-5678'
          }
        },
        {
          keyword: ROLES.ADMINISTRATOR,
          user: {
            id: 6,
            email: 'administrator@example.com',
            fullName: 'システム管理者',
            roles: ['ADMINISTRATOR'],
            phone: '03-5486-5678'
          }
        }
      ]

      const matchedConfig = roleUserConfigs.find((config) => roleText.includes(config.keyword))

      if (matchedConfig) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(matchedConfig.user))
        localStorage.setItem(STORAGE_KEYS.TOKEN, 'mock-token')
      }

      // All roles redirect to DASHBOARD route
      // DashboardView.vue will render the appropriate dashboard based on role
      router.push({ name: ROUTE_NAMES.DASHBOARD })
    }

    return {
      form,
      isLoading,
      errorMessage,
      validationMessage,
      validateEmail,
      validatePassword,
      doLogin,
      roles,
      loginAsRole
    }
  })

export const useLoginController = createLoginControllerStore()
export const createLoginControllerWithDeps = createLoginControllerStore
