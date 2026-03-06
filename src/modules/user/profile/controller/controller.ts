import { ref, computed, type Ref } from 'vue'
import { defineStore } from 'pinia'
import { useRouter } from 'vue-router'
import { STORAGE_KEYS } from '@/common/const/constants'
import type { User } from '@/common/entities/user.entities'
import type { ProfileFormData } from '../entities/entities'

interface ProfileController {
  form: Ref<ProfileFormData>
  isLoading: Ref<boolean>
  saveSuccess: Ref<boolean>
  user: Ref<User | null>
  userRoleText: Ref<string>
  load: () => void
  save: () => void
  cancel: () => void
}

const createProfileControllerStore = () =>
  defineStore('profileController', (): ProfileController => {
    const router = useRouter()

    const form = ref<ProfileFormData>({
      email: '',
      phone: '',
      department: '営業部',
      emailNotifications: true,
      approvalNotifications: true
    })

    const isLoading = ref(false)
    const saveSuccess = ref(false)
    const user = ref<User | null>(null)

    const refreshUser = () => {
      const userData = localStorage.getItem(STORAGE_KEYS.USER)
      if (userData) {
        try {
          user.value = JSON.parse(userData) as User
        } catch (e) {
          user.value = null
        }
      } else {
        user.value = null
      }
    }

    const getUserRoleText = (role: string): string => {
      switch (role) {
        case 'INPUT_USER':
          return '工事担当者'
        case 'CONSTRUCTION_MANAGER':
          return '工事責任者'
        case 'APPROVER':
          return '承認者'
        case 'OFFICER':
          return '工事安全'
        case 'AFFAIRS':
          return '総務'
        case 'ADMINISTRATOR':
          return '管理者'
        default:
          return ''
      }
    }

    const userRoleText = computed(() => {
      if (!user.value?.roles || user.value.roles.length === 0) return ''
      return getUserRoleText(user.value.roles[0]!)
    })

    const load = () => {
      refreshUser()

      const currentUser = user.value
      if (currentUser) {
        const userPhone = (currentUser as any).phone || ''

        const savedProfileData = localStorage.getItem('userProfile')
        let emailNotifications = true
        let approvalNotifications = true

        if (savedProfileData) {
          try {
            const profileData = JSON.parse(savedProfileData)
            emailNotifications = profileData.emailNotifications ?? true
            approvalNotifications = profileData.approvalNotifications ?? true
          } catch (e) {
            console.error('Error parsing user profile.scss data', e)
          }
        }

        form.value = {
          email: currentUser.email || '',
          phone: userPhone || '03-1234-5678',
          department: '営業部',
          emailNotifications,
          approvalNotifications
        }
      }
    }

    const save = () => {
      isLoading.value = true

      setTimeout(() => {
        const currentUser = user.value
        if (currentUser) {
          const updatedUser = {
            ...currentUser,
            email: form.value.email,
            phone: form.value.phone
          }
          localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser))
        }

        const profileData = {
          emailNotifications: form.value.emailNotifications,
          approvalNotifications: form.value.approvalNotifications
        }
        localStorage.setItem('userProfile', JSON.stringify(profileData))

        refreshUser()

        isLoading.value = false
        saveSuccess.value = true

        setTimeout(() => {
          saveSuccess.value = false
        }, 3000)
      }, 500)
    }

    const cancel = () => {
      router.back()
    }

    return {
      form,
      isLoading,
      saveSuccess,
      user,
      userRoleText,
      load,
      save,
      cancel
    }
  })

export const useProfileController = createProfileControllerStore()
export const createProfileControllerWithDeps = createProfileControllerStore
