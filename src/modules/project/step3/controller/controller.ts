/**
 * UI-014: Step 3 - RA Mode Decision
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { canAccessAdvancedRASteps } from '@/common/utils/rolePermissions'
import type { RAMode, RAModeData, ProjectSummary } from '../entities/entities'
import { STEP3_INDICATORS, RA_MODE_OPTIONS, VALIDATION_MESSAGES } from '../consts/step3.constants'
import { getVisitedSteps, markStepAsVisited } from '../../helpers/visited-steps'

interface Step3Controller {
  // State
  raModeData: Ref<RAModeData>
  projectSummary: Ref<ProjectSummary | null>
  isLoading: Ref<boolean>
  isSaving: Ref<boolean>
  errors: Ref<Record<string, string>>
  isDirty: Ref<boolean>
  showCancelDialog: Ref<boolean>

  // Computed
  stepIndicators: Ref<any[]>
  raModeOptions: Ref<any[]>
  isValid: Ref<boolean>
  nextStepRoute: Ref<string | null>

  // Actions
  initialize: (projectCode: string) => Promise<void>
  loadProjectSummary: (projectCode: string) => Promise<void>
  updateProjectSummary: (updates: Partial<ProjectSummary>) => void
  selectRAMode: (mode: RAMode) => void
  handleFileSelect: (file: File) => void
  handleFileRemove: () => void
  handleBack: () => void
  handleSaveDraftAndNavigate: () => Promise<void>
  handleDiscardAndNavigate: () => void
  cancelCancelAction: () => void
  handleSaveDraft: () => Promise<void>
  handleNext: () => void
}

interface Step3ControllerDeps {
  // For future repository injection
}

const createStep3ControllerStore = (deps: Step3ControllerDeps = {}) =>
  defineStore('step3Controller', (): Step3Controller => {
    const router = useRouter()
    const route = useRoute()

    // State
    const raModeData = ref<RAModeData>({
      projectCode: '',
      raMode: null
    })

    const projectSummary = ref<ProjectSummary | null>(null)
    const isLoading = ref(false)
    const isSaving = ref(false)
    const errors = ref<Record<string, string>>({})
    const isDirty = ref(false)
    const showCancelDialog = ref(false)

    // Computed
    const stepIndicators = computed(() => {
      const indicators = [...STEP3_INDICATORS]
      const projectCode = route.query.projectCode as string | undefined
      const currentStep = 3

      // Get visited steps for this project
      const visitedSteps = projectCode ? getVisitedSteps(projectCode) : []

      console.log('[Step3] Computing step indicators:', {
        projectCode,
        currentStep,
        visitedSteps,
        initialIndicators: indicators.map((s) => ({
          step: s.step,
          isCompleted: s.isCompleted,
          isAccessible: s.isAccessible
        }))
      })

      // If projectCode exists, allow navigation to:
      // 1. Completed steps (always accessible)
      // 2. Steps <= currentStep (current or previous steps)
      // 3. Visited steps (steps that have been accessed before)
      if (projectCode) {
        indicators.forEach((indicator, index) => {
          const isVisited = visitedSteps.includes(indicator.step)
          // Mark steps as accessible if:
          // 1. They are completed (always accessible to go back)
          // 2. They are <= currentStep (current or previous steps)
          // 3. They have been visited before (always accessible to go back)
          const shouldBeAccessible =
            indicator.isCompleted || indicator.step <= currentStep || isVisited
          if (shouldBeAccessible) {
            indicators[index] = {
              ...indicator,
              isAccessible: true
            }
          }
          console.log(`[Step3] Step ${indicator.step}:`, {
            isCompleted: indicator.isCompleted,
            step: indicator.step,
            currentStep,
            isVisited,
            shouldBeAccessible,
            finalIsAccessible: indicators[index]!.isAccessible
          })
        })
      }

      console.log(
        '[Step3] Final step indicators:',
        indicators.map((s) => ({
          step: s.step,
          isCompleted: s.isCompleted,
          isAccessible: s.isAccessible
        }))
      )

      return indicators
    })
    const raModeOptions = computed(() => RA_MODE_OPTIONS)

    const isValid = computed(() => {
      if (!raModeData.value.raMode) return false

      // For CUSTOMER_FILE, file upload is required
      if (raModeData.value.raMode === 'CUSTOMER_FILE') {
        return raModeData.value.uploadedFile !== null && raModeData.value.uploadedFile !== undefined
      }

      // For FULL_RA, no file needed (Excel upload happens in Steps 4-5)
      return true
    })

    const nextStepRoute = computed(() => {
      if (!raModeData.value.raMode) return null

      if (raModeData.value.raMode === 'FULL_RA') {
        return ROUTE_NAMES.UI_015 // Step 4: RA Precondition
      } else {
        // CUSTOMER_FILE skips to submission
        return ROUTE_NAMES.UI_017 // Submit Confirm (skip Step 4-5)
      }
    })

    // Actions
    const initialize = async (projectCode: string) => {
      // Check role permissions - INPUT_USER cannot access Step 3+
      if (!canAccessAdvancedRASteps()) {
        alert(
          '工事担当者は作業日程(Step 2)までの入力権限があります。\nRA方式の選択以降は工事責任者が実施してください。'
        )
        router.push({ name: ROUTE_NAMES.DASHBOARD }) // Redirect to dashboard
        return
      }

      isLoading.value = true
      errors.value = {}

      try {
        raModeData.value.projectCode = projectCode
        await loadProjectSummary(projectCode)
        isDirty.value = false

        // Mark current step as visited
        markStepAsVisited(projectCode, 3)
      } catch (error) {
        console.error('Failed to initialize Step 3:', error)
        errors.value.general = '初期化に失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadProjectSummary = async (projectCode: string) => {
      // In real app, load from API
      // const data = await projectRepository.getProjectSummary(projectCode)

      // Simulate API call with mock data
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Mock summary data
      projectSummary.value = {
        projectCode: projectCode || '25-00001',
        projectName: 'ABC工事',
        customer: 'Toyota',
        location: '東京都',
        projectPeriod: '2025-12-01 ~ 2025-12-31',
        contractAmount: 50000000,
        salesPerson: '山田太郎',
        constructionManager: '工事太郎',
        workLocationPillar: 'A-1',
        safetyManager: '安全太郎',
        workSupervisor: '作業太郎',
        creationDate: '2025/12/01',
        vendorName: '明治電機工業株式会社',
        constructor: '施工太郎',
        totalPersonnelDays: 155,
        scheduleDaysCount: 31
      }
    }

    const updateProjectSummary = (updates: Partial<ProjectSummary>) => {
      if (!projectSummary.value) return

      projectSummary.value = {
        ...projectSummary.value,
        ...updates
      }
      isDirty.value = true
    }

    const selectRAMode = (mode: RAMode) => {
      raModeData.value.raMode = mode
      raModeData.value.selectedAt = new Date()
      isDirty.value = true
      errors.value = {}

      // Reset uploaded file when switching to FULL_RA (which doesn't need file)
      if (mode === 'FULL_RA') {
        raModeData.value.uploadedFile = null
      }
    }

    const handleFileSelect = (file: File) => {
      raModeData.value.uploadedFile = file
      isDirty.value = true
      errors.value = {}
    }

    const handleFileRemove = () => {
      raModeData.value.uploadedFile = null
      isDirty.value = true
    }

    const handleBack = () => {
      if (isDirty.value) {
        // Show confirmation dialog if there are unsaved changes
        showCancelDialog.value = true
      } else {
        // No unsaved changes, navigate directly to Step 1
        navigateToStep1()
      }
    }

    const navigateToStep1 = () => {
      router.push({
        name: ROUTE_NAMES.UI_012,
        query: {
          projectCode: raModeData.value.projectCode
        }
      })
    }

    const handleSaveDraftAndNavigate = async () => {
      // Close dialog first
      showCancelDialog.value = false
      await handleSaveDraft()
      // After saving, navigate back to Step 1
      navigateToStep1()
    }

    const handleDiscardAndNavigate = () => {
      // Close dialog first
      showCancelDialog.value = false
      // Discard changes and navigate to Step 1
      navigateToStep1()
    }

    const cancelCancelAction = () => {
      // Just close the dialog, stay on page
      showCancelDialog.value = false
    }

    const handleSaveDraft = async () => {
      isSaving.value = true

      try {
        // In real app, save to API
        // await projectRepository.saveDraft(raModeData.value)

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800))

        isDirty.value = false

        // Show success message
        alert('一時保存しました')
      } catch (error) {
        console.error('Failed to save draft:', error)
        errors.value.general = '保存に失敗しました'
        alert('保存に失敗しました')
      } finally {
        isSaving.value = false
      }
    }

    const handleNext = () => {
      // Validate
      if (!raModeData.value.raMode) {
        errors.value.raMode = VALIDATION_MESSAGES.NO_RA_MODE_SELECTED
        alert('RA方式を選択してください')
        return
      }

      // Validate file upload for CUSTOMER_FILE only
      const requiresFile = raModeData.value.raMode === 'CUSTOMER_FILE'
      if (requiresFile && !raModeData.value.uploadedFile) {
        errors.value.file = 'ファイルをアップロードしてください'
        alert('簡易RAを選択した場合、RA帳票ファイルのアップロードが必須です')
        return
      }

      // Navigate based on RA mode
      const targetRoute = nextStepRoute.value
      if (!targetRoute) return

      router.push({
        name: targetRoute,
        query: {
          projectCode: raModeData.value.projectCode,
          raMode: raModeData.value.raMode
        }
      })
    }

    return {
      // State
      raModeData,
      projectSummary,
      isLoading,
      isSaving,
      errors,
      isDirty,
      showCancelDialog,

      // Computed
      stepIndicators,
      raModeOptions,
      isValid,
      nextStepRoute,

      // Actions
      initialize,
      loadProjectSummary,
      updateProjectSummary,
      selectRAMode,
      handleFileSelect,
      handleFileRemove,
      handleBack,
      handleSaveDraftAndNavigate,
      handleDiscardAndNavigate,
      cancelCancelAction,
      handleSaveDraft,
      handleNext
    }
  })

export const useStep3Controller = createStep3ControllerStore()
export const createStep3ControllerWithDeps = createStep3ControllerStore
