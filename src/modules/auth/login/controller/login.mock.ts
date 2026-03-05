/**
 * DEV ONLY — Mock login for demo and testing purposes.
 * Bypasses the API and sets user data directly in store and localStorage.
 *
 * REMOVE or tree-shake this file before production deployment.
 */

import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { STORAGE_KEYS, ROLES } from '@/common/const/constants'
import type { User } from '@/common/entities/user.entities'

const MOCK_USERS: Array<{ keyword: string; user: User }> = [
  {
    keyword: ROLES.INPUT_USER,
    user: {
      userId: 'USR-00001',
      email: 'yamada@example.com',
      fullName: '山田太郎',
      roles: [ROLES.INPUT_USER],
      roleDisplay: '工事担当者',
      departmentCode: 'DEPT-001',
      departmentName: '東京第一営業部',
      redirectTo: '/dashboard'
    }
  },
  {
    keyword: ROLES.CONSTRUCTION_MANAGER,
    user: {
      userId: 'USR-00002',
      email: 'sato@example.com',
      fullName: '佐藤次郎',
      roles: [ROLES.CONSTRUCTION_MANAGER],
      roleDisplay: '工事責任者',
      departmentCode: 'DEPT-002',
      departmentName: '東京第一営業部',
      redirectTo: '/dashboard'
    }
  },
  {
    keyword: ROLES.APPROVER,
    user: {
      userId: 'USR-00003',
      email: 'tanaka@example.com',
      fullName: '田中部長',
      roles: [ROLES.APPROVER],
      roleDisplay: '承認者',
      departmentCode: 'DEPT-003',
      departmentName: '東京第一営業部',
      redirectTo: '/dashboard'
    }
  },
  {
    keyword: ROLES.OFFICER,
    user: {
      userId: 'USR-00004',
      email: 'safety@example.com',
      fullName: '工事安全推進課',
      roles: [ROLES.OFFICER],
      roleDisplay: '工事安全',
      departmentCode: 'DEPT-004',
      departmentName: '安全管理部',
      redirectTo: '/dashboard'
    }
  },
  {
    keyword: ROLES.AFFAIRS,
    user: {
      userId: 'USR-00005',
      email: 'affairs@example.com',
      fullName: '総務課',
      roles: [ROLES.AFFAIRS],
      roleDisplay: '総務',
      departmentCode: 'DEPT-005',
      departmentName: '総務部',
      redirectTo: '/dashboard'
    }
  },
  {
    keyword: ROLES.ADMINISTRATOR,
    user: {
      userId: 'USR-00006',
      email: 'administrator@example.com',
      fullName: 'システム管理者',
      roles: [ROLES.ADMINISTRATOR],
      roleDisplay: '管理者',
      departmentCode: 'DEPT-006',
      departmentName: 'システム管理部',
      redirectTo: '/dashboard'
    }
  }
]

export const useMockLogin = () => {
  const router = useRouter()
  const userStore = useUserStore()

  const loginAsRole = (roleText: string): void => {
    const matched = MOCK_USERS.find((m) => roleText.includes(m.keyword))

    if (matched) {
      userStore.setUserData(matched.user)
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, 'mock-access-token')
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, 'mock-refresh-token')
    }

    router.push('/dashboard')
  }

  return { loginAsRole }
}