import { ref } from 'vue'
import { defineStore } from 'pinia'
import { STORAGE_KEYS } from '@/common/const/constants'
import type { User } from '@/common/entities/user.entities'

export const useUserStore = defineStore('user', () => {
  const userData = ref<User | null>(null)

  const initUserData = () => {
    const currentUser = localStorage.getItem(STORAGE_KEYS.USER)

    if (currentUser) {
      userData.value = JSON.parse(currentUser)
    }
  }

  const setUserData = (data: User) => {
    userData.value = data
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(data))
  }

  const clearUserData = () => {
    userData.value = null
    localStorage.removeItem(STORAGE_KEYS.USER)
  }

  return { userData, initUserData, setUserData, clearUserData }
})
