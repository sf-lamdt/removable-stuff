/**
 * UI-022: Version Detail View
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { VersionDetail } from '../entities/entities'

interface VersionDetailController {
  // State
  versionDetail: Ref<VersionDetail | null>
  isLoading: Ref<boolean>
  errors: Ref<Record<string, string>>

  // Actions
  initialize: (projectCode: string, version: number) => Promise<void>
  loadVersionDetail: (projectCode: string, version: number) => Promise<void>
  handleClose: () => void
}

interface VersionDetailControllerDeps {
  // For future repository injection
}

const createVersionDetailControllerStore = (deps: VersionDetailControllerDeps = {}) =>
  defineStore('versionDetailController', (): VersionDetailController => {
    const router = useRouter()

    // State
    const versionDetail = ref<VersionDetail | null>(null)
    const isLoading = ref(false)
    const errors = ref<Record<string, string>>({})

    // Actions
    const initialize = async (projectCode: string, version: number) => {
      isLoading.value = true
      errors.value = {}

      try {
        await loadVersionDetail(projectCode, version)
      } catch (error) {
        console.error('Failed to load version detail:', error)
        errors.value.general = 'バージョン詳細の読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadVersionDetail = async (projectCode: string, version: number) => {
      // In real app, load from API
      // const data = await projectRepository.getVersionDetail(projectCode, version)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Mock version detail - different data per version
      versionDetail.value = {
        projectCode,
        projectName: 'GHI工事',
        version,
        customer: 'Nissan',
        location: '東京都渋谷区',
        startDate: '2025-10-01',
        endDate: '2025-10-31',
        contractAmount: version === 3 ? 55000000 : version === 2 ? 52000000 : 50000000,
        salesPerson: '営業太郎',
        constructionManager: '工事太郎',
        status: version === 3 ? 'APPROVED' : version === 2 ? 'APPROVED' : 'COMPLETED',

        raMode: 'FULL_RA',
        raMeetingStatus: 'CONDUCTED',

        totalPersonnelDays: 155 + (version - 1) * 10,
        scheduleDaysCount: 31,

        preconditionCount: 4,
        workProcessCount: 2,
        hazardRiskCount: 2,

        createdAt: new Date(
          version === 3 ? '2025-12-20' : version === 2 ? '2025-12-15' : '2025-12-01'
        ),
        createdBy: '工事太郎',
        updatedAt: new Date(
          version === 3 ? '2025-12-20' : version === 2 ? '2025-12-15' : '2025-12-01'
        ),
        updatedBy: '工事太郎',
        approvedAt: new Date(
          version === 3 ? '2025-12-22' : version === 2 ? '2025-12-18' : '2025-12-05'
        )
      }
    }

    const handleClose = () => {
      // Navigate back to version history
      router.push({
        name: ROUTE_NAMES.UI_021,
        params: { projectCode: versionDetail.value?.projectCode }
      })
    }

    return {
      // State
      versionDetail,
      isLoading,
      errors,

      // Actions
      initialize,
      loadVersionDetail,
      handleClose
    }
  })

export const useVersionDetailController = createVersionDetailControllerStore()
export const createVersionDetailControllerWithDeps = createVersionDetailControllerStore
