/**
 * UI-019: Edit Draft/Awaiting/Rejected Project (FR3, FR5, FR16)
 * Pinia controller with role-based access and rejection handling
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { EditProjectData, RejectionInfo } from '../entities/entities'
import { getProjectStatus } from '@/modules/project/common/services/mockProjectStatus'

// Import step controllers to reuse
import { useStep1Controller } from '@/modules/project/step1'
import { useStep2Controller } from '@/modules/project/step2'
import { useStep3Controller } from '@/modules/project/step3'
import { useStep4Controller } from '@/modules/project/step4'
import { useStep5Controller } from '@/modules/project/step5'

interface EditProjectController {
  // State
  editData: Ref<EditProjectData>
  projectData: Ref<{ code: string; name: string; status: string }>
  isLoading: Ref<boolean>
  errors: Ref<Record<string, string>>
  projectStatus: Ref<string>
  currentVersion: Ref<number>
  rejectionInfo: Ref<RejectionInfo | null>
  isRejected: Ref<boolean>
  currentStep: Ref<number>
  stepIndicators: Ref<any[]>

  // Computed
  canEditAllSteps: Ref<boolean>
  canEditStep1And2Only: Ref<boolean>
  getEditableSteps: Ref<number[]>

  // Actions
  initialize: (projectCode: string) => Promise<void>
  loadProjectData: (projectCode: string) => Promise<void>
  navigateToStep: (step: number) => void
  saveDraft: () => Promise<void>
  handoffToCM: () => Promise<void>
  resubmit: (explanation: string) => Promise<void>
  handleStepClick: (step: number) => void
  handleNext: () => void
  handleBack: () => void
}

interface EditProjectControllerDeps {
  // For future repository injection
}

const createEditProjectControllerStore = (deps: EditProjectControllerDeps = {}) =>
  defineStore('editProjectController', (): EditProjectController => {
    const router = useRouter()
    const route = useRoute()

    // State
    const editData = ref<EditProjectData>({
      projectCode: '',
      status: 'DRAFT',
      isLoaded: false,
      currentStep: 1,
      canEditAllSteps: true, // Default to 工事責任者
      canEditStep1And2Only: false
    })

    const projectData = ref({
      code: '',
      name: '',
      status: ''
    })

    const isLoading = ref(false)
    const errors = ref<Record<string, string>>({})
    const projectStatus = ref<string>('DRAFT')
    const currentVersion = ref<number>(1)
    const rejectionInfo = ref<RejectionInfo | null>(null)
    const isRejected = computed(() => projectStatus.value === 'REJECTED')
    const currentStep = ref<number>(1)

    // Mock user role detection (in real app, get from useUserStore)
    const userRoles = ref(['CONSTRUCTION_MANAGER']) // or ['INPUT_USER']
    const isCPIC = computed(() => userRoles.value.includes('INPUT_USER'))
    const isCM = computed(() => userRoles.value.includes('CONSTRUCTION_MANAGER'))

    // Computed - Editable steps based on role and status (v5.6)
    const getEditableSteps = computed(() => {
      // DRAFT and AWAITING_SUBMISSION: role-based access (v5.6 change)
      if (projectStatus.value === 'DRAFT' || projectStatus.value === 'AWAITING_SUBMISSION') {
        if (isCPIC.value) {
          return [1, 2] // CPIC: Steps 1-2 only
        } else if (isCM.value) {
          return [1, 2, 3, 4, 5] // CM: All steps
        }
      }

      // REJECTED: CM can edit all steps for resubmission
      if (projectStatus.value === 'REJECTED') {
        return [1, 2, 3, 4, 5] // CM: All steps
      }

      return []
    })

    const canEditAllSteps = computed(() => isCM.value)
    const canEditStep1And2Only = computed(() => isCPIC.value)

    // Step indicators with completion and accessibility status
    const stepIndicators = computed(() => {
      const editableSteps = getEditableSteps.value

      return [
        {
          step: 1,
          label: '基本情報',
          isActive: currentStep.value === 1,
          isCompleted: false, // TODO: track completion per step
          isAccessible: editableSteps.includes(1)
        },
        {
          step: 2,
          label: '作業工程',
          isActive: currentStep.value === 2,
          isCompleted: false,
          isAccessible: editableSteps.includes(2)
        },
        {
          step: 3,
          label: 'RA方式決定',
          isActive: currentStep.value === 3,
          isCompleted: false,
          isAccessible: editableSteps.includes(3)
        },
        {
          step: 4,
          label: 'RA前提条件',
          isActive: currentStep.value === 4,
          isCompleted: false,
          isAccessible: editableSteps.includes(4)
        },
        {
          step: 5,
          label: 'RA危険源分析',
          isActive: currentStep.value === 5,
          isCompleted: false,
          isAccessible: editableSteps.includes(5)
        }
      ]
    })

    // Actions
    const initialize = async (projectCode: string) => {
      isLoading.value = true
      errors.value = {}

      try {
        await loadProjectData(projectCode)
        editData.value.isLoaded = true
      } catch (error) {
        console.error('Failed to load project for edit:', error)
        errors.value.general = 'プロジェクトの読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadProjectData = async (projectCode: string) => {
      // In real app, load from API
      // const data = await projectRepository.getProject(projectCode)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      editData.value.projectCode = projectCode

      // Get project status from mock service (in real app, from API)
      const statusInfo = getProjectStatus(projectCode)
      projectStatus.value = statusInfo.status
      currentVersion.value = statusInfo.version

      // Map status to EditProjectData format (only editable statuses)
      // Map 'AWAITING' to 'AWAITING_SUBMISSION', only set if in allowed set
      if (statusInfo.status === 'AWAITING') {
        editData.value.status = 'AWAITING_SUBMISSION'
      } else if (statusInfo.status === 'DRAFT' || statusInfo.status === 'REJECTED') {
        editData.value.status = statusInfo.status
      } else {
        // For other statuses (SUBMITTED, APPROVED, COMPLETED), default to DRAFT
        // since editData.status only tracks editable statuses
        editData.value.status = 'DRAFT'
      }

      // Set project data
      projectData.value = {
        code: projectCode,
        name: 'A電気工事', // Mock name - in real app from API
        status: statusInfo.status
      }

      // Load rejection info if status is REJECTED
      if (statusInfo.status === 'REJECTED') {
        rejectionInfo.value = {
          reason: '工事期間が不正確です。確認して再申請してください。',
          rejectedBy: '田中部長',
          rejectedAt: '2025-12-15 10:30'
        }
      }

      console.log('EditProjectController - Loading project:', projectCode)
      console.log('EditProjectController - Status Info:', statusInfo)
      console.log('EditProjectController - Status:', projectStatus.value)
      console.log('EditProjectController - Is Rejected:', isRejected.value)

      // Load data into each step controller
      // Step 1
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

      // Check user role for permissions
      // In real app, get from user context
      editData.value.canEditAllSteps = true // 工事責任者
      editData.value.canEditStep1And2Only = false
    }

    const navigateToStep = (step: number) => {
      const projectCode = editData.value.projectCode
      const isApproved = projectStatus.value === 'APPROVED'
      const mode = isApproved ? 'version' : 'edit'
      const newVersion = isApproved ? (currentVersion.value + 1).toString() : undefined

      const query: any = { projectCode, mode }
      if (newVersion) {
        query.newVersion = newVersion
      }

      switch (step) {
        case 1:
          router.push({
            name: ROUTE_NAMES.UI_012,
            query
          })
          break
        case 2:
          router.push({
            name: ROUTE_NAMES.UI_013,
            query
          })
          break
        case 3:
          router.push({
            name: ROUTE_NAMES.UI_014,
            query
          })
          break
        case 4:
          router.push({
            name: ROUTE_NAMES.UI_015,
            query
          })
          break
        case 5:
          router.push({
            name: ROUTE_NAMES.UI_016_STEP5,
            query
          })
          break
      }
    }

    const saveDraft = async () => {
      // In real app, save to API
      // await projectRepository.saveDraft(editData.value.projectCode)

      await new Promise((resolve) => setTimeout(resolve, 800))
      console.log('Draft saved successfully')
    }

    const handoffToCM = async () => {
      // In real app, update status to AWAITING_SUBMISSION
      // await projectRepository.handoffToCM(editData.value.projectCode)

      await new Promise((resolve) => setTimeout(resolve, 800))
      projectStatus.value = 'AWAITING_SUBMISSION'
      console.log('Handed off to CM successfully')
    }

    const resubmit = async (explanation: string) => {
      // In real app, resubmit with explanation
      // await projectRepository.resubmit(editData.value.projectCode, explanation)

      await new Promise((resolve) => setTimeout(resolve, 800))
      projectStatus.value = 'SUBMITTED'
      console.log('Resubmitted successfully with explanation:', explanation)
    }

    // Handle step click from StepIndicator
    const handleStepClick = (step: number) => {
      const editableSteps = getEditableSteps.value

      if (editableSteps.includes(step)) {
        currentStep.value = step
      } else {
        console.warn('Step', step, 'is not accessible for current user role')
      }
    }

    // Handle [次へ] button - navigate to next step
    const handleNext = () => {
      if (currentStep.value < 5) {
        currentStep.value++

        // Show view-only indicator for CPIC on steps 3-5
        if (isCPIC.value && currentStep.value >= 3) {
          alert('このステップは閲覧のみです。工事責任者のみ編集できます。')
        }
      } else {
        // From Step 5, navigate to Submit Confirmation (UI-017)
        router.push({
          name: ROUTE_NAMES.UI_017,
          query: { projectCode: editData.value.projectCode }
        })
      }
    }

    // Handle [戻る] button
    const handleBack = () => {
      const from = route.query.from as string
      if (from === 'detail') {
        router.push({
          name: ROUTE_NAMES.UI_016, // Project Detail
          params: { projectCode: editData.value.projectCode }
        })
      } else {
        router.push({ name: ROUTE_NAMES.UI_010 })
      }
    }

    return {
      // State
      editData,
      projectData,
      isLoading,
      errors,
      projectStatus,
      currentVersion,
      rejectionInfo,
      isRejected,
      currentStep,
      stepIndicators,

      // Computed
      canEditAllSteps,
      canEditStep1And2Only,
      getEditableSteps,

      // Actions
      initialize,
      loadProjectData,
      navigateToStep,
      saveDraft,
      handoffToCM,
      resubmit,
      handleStepClick,
      handleNext,
      handleBack
    }
  })

export const useEditProjectController = createEditProjectControllerStore()
export const createEditProjectControllerWithDeps = createEditProjectControllerStore
