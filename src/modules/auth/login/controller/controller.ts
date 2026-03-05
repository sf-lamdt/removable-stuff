import { ref, type Ref } from 'vue'
import { defineStore } from 'pinia'
import createLoginRepository from '../repository/repository'
import createLoginUseCase from '../usecases/login.usecase'
import type { LoginPayload, RoleOption } from '../entities/entities'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { HttpError } from '@/common/network/types'
import type { LoginRepository } from '../repository/repository.interface'
import { ROLES, STORAGE_KEYS, ROLE_CODES } from '@/common/const/constants'
import type { User } from '@/stores/user'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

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
      // 工事担当者 (CPIC) → SC-02-01 (Dashboard)
      {
        text: '工事担当者 (Construction Person in Charge)',
        route: ROUTE_NAMES.DASHBOARD,
        color: 'primary'
      },
      // 工事責任者 (CM) → SC-02-01 (Dashboard)
      { text: '工事責任者 (Construction Manager)', route: ROUTE_NAMES.DASHBOARD, color: 'primary' },
      // 承認者 (Approver) → SC-02-01 (Dashboard)
      { text: '承認者 (Approver)', route: ROUTE_NAMES.DASHBOARD, color: 'primary' },
      // 工事安全 (SO) → SC-02-02 (Safety Dashboard)
      { text: '工事安全 (Safety Officer)', route: ROUTE_NAMES.SC_02_02, color: 'primary' },
      // 総務 (GA) → SC-02-03 (GA Dashboard)
      { text: '総務 (General Affairs)', route: ROUTE_NAMES.SC_02_03, color: 'primary' },
      // 管理者 (Admin) → Dashboard (RoleDashboard.vue with AdminDashboardView)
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
      // Mock login for demo environment - set user and role based on selection

      // Get the role code for the selected role
      const roleCodeMap: Record<string, string> = {
        工事担当者: ROLE_CODES.INPUT_USER,
        工事責任者: ROLE_CODES.CONSTRUCTION_MANAGER,
        承認者: ROLE_CODES.APPROVER,
        工事安全: ROLE_CODES.OFFICER,
        総務: ROLE_CODES.AFFAIRS,
        管理者: ROLE_CODES.ADMINISTRATOR
      }

      // Find matching role code
      let selectedRoleCode = ''
      for (const [key, code] of Object.entries(roleCodeMap)) {
        if (roleText.includes(key)) {
          selectedRoleCode = code
          break
        }
      }

      const roleUserConfigs: Array<{ keyword: string; user: User; roleCode: string }> = [
        {
          keyword: ROLES.INPUT_USER,
          roleCode: ROLE_CODES.INPUT_USER,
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
          roleCode: ROLE_CODES.CONSTRUCTION_MANAGER,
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
          roleCode: ROLE_CODES.APPROVER,
          user: {
            id: 3,
            email: 'tanaka@example.com',
            fullName: '田中承認者',
            roles: ['APPROVER'],
            phone: '03-1234-5697'
          }
        },
        {
          keyword: ROLES.OFFICER,
          roleCode: ROLE_CODES.OFFICER,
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
          roleCode: ROLE_CODES.AFFAIRS,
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
          roleCode: ROLE_CODES.ADMINISTRATOR,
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
        // Save user and token to localStorage
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(matchedConfig.user))
        localStorage.setItem(STORAGE_KEYS.TOKEN, 'mock-token')
        localStorage.setItem(STORAGE_KEYS.SELECTED_ROLE_VIEW, selectedRoleCode)

        // Initialize user store with the new user data
        userStore.initUserData()
      }

      // Navigate to the specified route (already set in role configuration)
      router.push({ name: routeName })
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
