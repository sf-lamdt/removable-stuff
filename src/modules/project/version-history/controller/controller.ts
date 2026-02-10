/**
 * UI-021: Version History
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { VersionItem } from '../entities/entities'
import { MOCK_VERSIONS } from '../consts/version-history.constants'

interface VersionHistoryController {
  // State
  projectCode: Ref<string>
  projectName: Ref<string>
  versions: Ref<VersionItem[]>
  isLoading: Ref<boolean>
  errors: Ref<Record<string, string>>

  // Actions
  initialize: (projectCode: string) => Promise<void>
  loadVersionHistory: (projectCode: string) => Promise<void>
  handleViewDetail: (version: VersionItem) => void
  handleClose: () => void
}

interface VersionHistoryControllerDeps {
  // For future repository injection
}

const createVersionHistoryControllerStore = (deps: VersionHistoryControllerDeps = {}) =>
  defineStore('versionHistoryController', (): VersionHistoryController => {
    const router = useRouter()

    // State
    const projectCode = ref('')
    const projectName = ref('')
    const versions = ref<VersionItem[]>([])
    const isLoading = ref(false)
    const errors = ref<Record<string, string>>({})

    // Actions
    const initialize = async (code: string) => {
      isLoading.value = true
      errors.value = {}

      try {
        await loadVersionHistory(code)
      } catch (error) {
        console.error('Failed to load version history:', error)
        errors.value.general = 'バージョン履歴の読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadVersionHistory = async (code: string) => {
      // In real app, load from API
      // const data = await projectRepository.getVersionHistory(code)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      projectCode.value = code
      projectName.value = 'GHI工事' // Mock project name
      versions.value = MOCK_VERSIONS
    }

    const handleViewDetail = (version: VersionItem) => {
      // Navigate to version detail UI-022
      router.push({
        name: ROUTE_NAMES.UI_022,
        params: {
          projectCode: projectCode.value,
          version: version.version
        }
      })
    }

    const handleClose = () => {
      // Navigate back to project detail
      router.push({
        name: ROUTE_NAMES.UI_016,
        params: { projectCode: projectCode.value }
      })
    }

    return {
      // State
      projectCode,
      projectName,
      versions,
      isLoading,
      errors,

      // Actions
      initialize,
      loadVersionHistory,
      handleViewDetail,
      handleClose
    }
  })

export const useVersionHistoryController = createVersionHistoryControllerStore()
export const createVersionHistoryControllerWithDeps = createVersionHistoryControllerStore
