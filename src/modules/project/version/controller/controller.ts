/**
 * UI-020: Edit Approved Project (Create New Version)
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { VersionEditData } from '../entities/entities'

// Import step controllers to reuse
import { useStep1Controller } from '@/modules/project/step1'
import { useStep2Controller } from '@/modules/project/step2'
import { useStep3Controller } from '@/modules/project/step3'
import { useStep4Controller } from '@/modules/project/step4'
import { useStep5Controller } from '@/modules/project/step5'

interface VersionEditController {
  // State
  versionData: Ref<VersionEditData>
  isLoading: Ref<boolean>
  errors: Ref<Record<string, string>>

  // Computed
  lockedFields: Ref<string[]>

  // Actions
  initialize: (projectCode: string) => Promise<void>
  loadProjectDataForVersion: (projectCode: string) => Promise<void>
  navigateToStep: (step: number) => void
}

interface VersionEditControllerDeps {
  // For future repository injection
}

const createVersionEditControllerStore = (deps: VersionEditControllerDeps = {}) =>
  defineStore('versionEditController', (): VersionEditController => {
    const router = useRouter()

    // State
    const versionData = ref<VersionEditData>({
      projectCode: '',
      currentVersion: 1,
      newVersion: 2,
      baseStatus: 'APPROVED',
      isLoaded: false,
      currentStep: 1,
      lockedFields: [
        'projectCode', // Always locked
        'customer', // Locked for version edits
        'location' // Locked for version edits
      ]
    })

    const isLoading = ref(false)
    const errors = ref<Record<string, string>>({})

    // Computed
    const lockedFields = computed(() => versionData.value.lockedFields)

    // Actions
    const initialize = async (projectCode: string) => {
      isLoading.value = true
      errors.value = {}

      try {
        await loadProjectDataForVersion(projectCode)
        versionData.value.isLoaded = true
      } catch (error) {
        console.error('Failed to load project for version edit:', error)
        errors.value.general = 'プロジェクトの読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadProjectDataForVersion = async (projectCode: string) => {
      // In real app, load from API
      // const data = await projectRepository.getProject(projectCode)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Set version info
      versionData.value.projectCode = projectCode
      versionData.value.currentVersion = 1 // From API
      versionData.value.newVersion = 2 // From API (currentVersion + 1)

      // Load data into each step controller
      // Step 1 - with locked fields (reads projectCode from route)
      const step1Controller = useStep1Controller()
      await step1Controller.initialize()

      // Step 2
      const step2Controller = useStep2Controller()
      await step2Controller.initialize(projectCode)

      // Step 3
      const step3Controller = useStep3Controller()
      await step3Controller.initialize(projectCode)

      // Step 4 & 5 (if FULL_RA)
      const step4Controller = useStep4Controller()
      const step5Controller = useStep5Controller()

      // Load based on RA mode
      const raMode = step3Controller.raModeData.raMode
      if (raMode === 'FULL_RA') {
        await step4Controller.initialize(projectCode, raMode)
        await step5Controller.initialize(projectCode, raMode)
      }
    }

    const navigateToStep = (step: number) => {
      const projectCode = versionData.value.projectCode

      switch (step) {
        case 1:
          router.push({
            name: ROUTE_NAMES.UI_012,
            query: {
              projectCode,
              mode: 'version',
              newVersion: versionData.value.newVersion
            }
          })
          break
        case 2:
          router.push({
            name: ROUTE_NAMES.UI_013,
            query: { projectCode, mode: 'version' }
          })
          break
        case 3:
          router.push({
            name: ROUTE_NAMES.UI_014,
            query: { projectCode, mode: 'version' }
          })
          break
        case 4:
          router.push({
            name: ROUTE_NAMES.UI_015,
            query: { projectCode, mode: 'version' }
          })
          break
        case 5:
          router.push({
            name: ROUTE_NAMES.UI_016_STEP5,
            query: { projectCode, mode: 'version' }
          })
          break
      }
    }

    return {
      // State
      versionData,
      isLoading,
      errors,

      // Computed
      lockedFields,

      // Actions
      initialize,
      loadProjectDataForVersion,
      navigateToStep
    }
  })

export const useVersionEditController = createVersionEditControllerStore()
export const createVersionEditControllerWithDeps = createVersionEditControllerStore
