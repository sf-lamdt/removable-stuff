import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { STORAGE_KEYS, ROLE_CODES } from '@/common/const/constants'

export interface User {
  id: number
  email: string
  fullName: string
  roles: string[]
  phone: string
}

export type RoleViewType =
  | 'INPUT_USER'
  | 'CONSTRUCTION_MANAGER'
  | 'APPROVER'
  | 'OFFICER'
  | 'ADMINISTRATOR'

export const useUserStore = defineStore('user', () => {
  const userData = ref<User | null>(null)
  const selectedRoleView = ref<RoleViewType | null>(null)

  const initUserData = () => {
    const currentUser = localStorage.getItem(STORAGE_KEYS.USER)

    if (currentUser) {
      userData.value = JSON.parse(currentUser)
    }

    // Load selected role view from session storage
    const storedRoleView = localStorage.getItem(STORAGE_KEYS.SELECTED_ROLE_VIEW)
    if (storedRoleView) {
      selectedRoleView.value = storedRoleView as RoleViewType
    }
  }

  const setUserData = (data: User) => {
    userData.value = data
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(data))
  }

  const setSelectedRoleView = (roleView: RoleViewType) => {
    selectedRoleView.value = roleView
    localStorage.setItem(STORAGE_KEYS.SELECTED_ROLE_VIEW, roleView)
  }

  const clearUserData = () => {
    userData.value = null
    selectedRoleView.value = null
    localStorage.removeItem(STORAGE_KEYS.USER)
    localStorage.removeItem(STORAGE_KEYS.SELECTED_ROLE_VIEW)
  }

  const isOfficer = computed(() => userData.value?.roles.includes(ROLE_CODES.OFFICER))
  const isAdministrator = computed(() => userData.value?.roles.includes(ROLE_CODES.ADMINISTRATOR))
  const needsRoleViewSelection = computed(
    () => isOfficer.value || isAdministrator.value
  )
  const hasSelectedRoleView = computed(() => selectedRoleView.value !== null)

  return {
    userData,
    selectedRoleView,
    initUserData,
    setUserData,
    setSelectedRoleView,
    clearUserData,
    isOfficer,
    isAdministrator,
    needsRoleViewSelection,
    hasSelectedRoleView
  }
})
