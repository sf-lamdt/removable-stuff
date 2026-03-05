/**
 * UI-017: Submit Confirmation
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { SubmitConfirmationData, ProjectSummary } from '../entities/entities'
import {
  MOCK_APPROVAL_ROUTE,
  MAX_COMMENT_LENGTH,
  SUBMIT_INDICATORS
} from '../consts/submit.constants'
import { getVisitedSteps, markStepAsVisited } from '../../helpers/visited-steps'

interface SubmitController {
  // State
  submitData: Ref<SubmitConfirmationData>
  isLoading: Ref<boolean>
  isSubmitting: Ref<boolean>
  showConfirmModal: Ref<boolean>
  showSignboardExportDialog: Ref<boolean>
  errors: Ref<Record<string, string>>

  // Computed
  isValid: Ref<boolean>
  commentLength: Ref<number>
  commentRemaining: Ref<number>
  backDestinationText: Ref<string>
  stepIndicators: Ref<any[]>

  // Actions
  initialize: (projectCode: string) => Promise<void>
  loadProjectSummary: (projectCode: string) => Promise<void>
  updateComment: (comment: string) => void
  showSubmitConfirmation: () => void
  hideSubmitConfirmation: () => void
  showSignboardExportDialogAction: () => void
  hideSignboardExportDialog: () => void
  handleCancel: () => void
  handleSubmit: () => Promise<void>
  handleExportSignboard: () => void
  handleExportRASubmission: () => void
  handleExportRADisplay: () => void
  handleStepClick: (step: number) => void
}

const createSubmitControllerStore = () =>
  defineStore('submitController', (): SubmitController => {
    const router = useRouter()
    const route = useRoute()

    // Generate application number: AP-{YYYY}-{NNNNN}
    const generateApplicationNumber = (): string => {
      const year = new Date().getFullYear()
      // In real app, get next sequence from API
      const sequence = Math.floor(Math.random() * 99999) + 1
      return `AP-${year}-${String(sequence).padStart(5, '0')}`
    }

    // State
    const submitData = ref<SubmitConfirmationData>({
      projectCode: '',
      applicationNumber: undefined,
      projectSummary: {} as ProjectSummary,
      raMeetingStatus: 'NOT_CONDUCTED',
      approvalRoute: [],
      managerComment: ''
    })

    const isLoading = ref(false)
    const isSubmitting = ref(false)
    const showConfirmModal = ref(false)
    const showSignboardExportDialog = ref(false)
    const errors = ref<Record<string, string>>({})

    // Computed
    const isValid = computed(() => {
      return true
    })

    const commentLength = computed(() => {
      return submitData.value.managerComment.length
    })

    const commentRemaining = computed(() => {
      return MAX_COMMENT_LENGTH - commentLength.value
    })

    const backDestinationText = computed(() => {
      const raMode = submitData.value.projectSummary.raMode
      if (raMode === 'FULL_RA') {
        return '← Step 5に戻る'
      } else if (raMode === 'CUSTOMER_FILE') {
        return '← Step 3に戻る'
      }
      return '← 戻る'
    })

    const stepIndicators = computed(() => {
      const indicators = [...SUBMIT_INDICATORS]
      const projectCode = route.query.projectCode as string | undefined
      const currentStep = 5

      // Get visited steps for this project
      const visitedSteps = projectCode ? getVisitedSteps(projectCode) : []

      if (projectCode) {
        indicators.forEach((indicator, index) => {
          const isVisited = visitedSteps.includes(indicator.step)
          const shouldBeAccessible =
            indicator.isCompleted || indicator.step <= currentStep || isVisited
          if (shouldBeAccessible) {
            indicators[index] = {
              ...indicator,
              isAccessible: true
            }
          }
        })
      }

      return indicators
    })

    // Actions
    const initialize = async (projectCode: string) => {
      isLoading.value = true
      errors.value = {}

      try {
        submitData.value.projectCode = projectCode
        await loadProjectSummary(projectCode)

        // Generate application number when entering UI-017
        submitData.value.applicationNumber = generateApplicationNumber()

        // Load approval route from org hierarchy
        submitData.value.approvalRoute = MOCK_APPROVAL_ROUTE

        // Default RA meeting status
        submitData.value.raMeetingStatus = 'NOT_CONDUCTED'

        // Mark current step as visited
        markStepAsVisited(projectCode, 5)
      } catch (error) {
        console.error('Failed to initialize Submit Confirmation:', error)
        errors.value.general = '初期化に失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadProjectSummary = async (projectCode: string) => {
      // In real app, aggregate data from all steps
      // const data = await projectRepository.getProjectSummary(projectCode)

      // Simulate API call with mock data
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Get raMode from route query
      const raMode = (route.query.raMode as string) || 'FULL_RA'

      // Mock aggregated summary
      submitData.value.projectSummary = {
        // Step 1 - Basic Project Info
        projectCode: projectCode || '25-00001',
        companyName: '明治電機工業株式会社',
        creator: 'システム管理者',
        salesGroup: '第1営業本部',
        constructionPersonInCharge: '工事担当太郎',
        cpicPhone: '03-1234-5678',
        constructionManager: '工事責任太郎',
        cmPhone: '03-1234-5679',
        customerOrderNo: 'ORD-2025-001',
        projectName: 'ABC工事',
        startDate: '2025-12-01',
        endDate: '2025-12-31',
        projectPeriod: '2025-12-01 ~ 2025-12-31',

        // Step 1 - Client Information
        clientCode: 'CLI-001',
        clientName: 'Toyota自動車株式会社',
        customer: 'Toyota自動車株式会社', // Legacy
        clientDepartment: '生産管理部',
        contactName: '担当者一郎',
        contactPhone: '052-1234-5678',

        // Step 1 - Contract Type
        contractType: 'prime',
        orderingCompany: '',

        // Step 1 - Contract Amount
        contractAmount: 50000000,

        // Step 1 - Work Location
        factoryName: '豊田工場',
        address: '愛知県豊田市',
        location: '愛知県豊田市', // Legacy
        buildingName: '第1建屋',
        workLocationPillar: 'A-1',
        siteManagementDept: '現場管理部',
        siteManagerName: '現場管理太郎',
        siteManagerPhone: '052-1234-5679',

        // Step 1 - Construction Company
        internalReferenceNo: 'REF-2025-001',
        constructionCompanyCode: 'CC-001',
        constructionCompanyName: '明治電機工業株式会社',
        vendorName: '明治電機工業株式会社', // Legacy
        constructionContactPerson: '施工担当太郎',
        constructionContactPhone: '03-1234-5680',
        workSupervisor: '作業責任太郎',
        supervisorMobilePhone: '090-1234-5678',
        constructor: '作業責任太郎', // Legacy
        safetyManager: '安全太郎', // Legacy

        // Step 1 - Labor Insurance
        laborInsuranceNo: '23114604680-000',
        workContentType: '機械装置の組立て又は据付けの事業 (361)',

        // Step 1 - 帳票設定 (Form Settings)
        emergencyContactForm: '第1営業本部（デンソー用）',
        workerListType: '一般',
        workInstructionsType: 'ロックアウト＋5段階KYM',
        companySpecifiedForm: 'デンソー',

        // Step 1 - Risk Management Flags
        riskPinchEntanglement: 'yes',
        riskVehicle: 'no',
        riskElectricShock: 'yes',
        riskHeavyObjects: 'yes',
        riskFall: 'no',
        riskHotWork: 'no',
        riskEnvironment: 'no',

        // Legacy fields
        creationDate: '2025/12/01',

        // Step 2
        totalPersonnelDays: 155,
        scheduleDaysCount: 31,

        // Step 3
        raMode: raMode as 'FULL_RA' | 'CUSTOMER_FILE',

        // Step 3 - Uploaded file (for CUSTOMER_FILE)
        ...(raMode === 'CUSTOMER_FILE'
          ? {
              uploadedFileName: 'Toyota_RA_Form_2025.xlsx',
              uploadedFileSize: 3670016, // ~3.5 MB
              uploadedFileType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            }
          : {}),

        // Step 4-5 (if FULL_RA)
        ...(raMode === 'FULL_RA'
          ? {
              preconditionCount: 4,
              workProcessCount: 2,
              hazardCount: 2
            }
          : {})
      }
    }

    const updateComment = (comment: string) => {
      if (comment.length <= MAX_COMMENT_LENGTH) {
        submitData.value.managerComment = comment
      }
    }

    const showSubmitConfirmation = () => {
      showConfirmModal.value = true
    }

    const hideSubmitConfirmation = () => {
      showConfirmModal.value = false
    }

    const showSignboardExportDialogAction = () => {
      showSignboardExportDialog.value = true
    }

    const hideSignboardExportDialog = () => {
      showSignboardExportDialog.value = false
    }

    const handleCancel = () => {
      // Return to previous step based on RA mode
      const raMode = submitData.value.projectSummary.raMode

      if (raMode === 'FULL_RA') {
        // Return to Step 5 (Hazard Analysis)
        router.push({
          name: ROUTE_NAMES.UI_016_STEP5,
          query: {
            projectCode: submitData.value.projectCode,
            raMode
          }
        })
      } else {
        // CUSTOMER_FILE skip Steps 4-5, return to Step 3
        router.push({
          name: ROUTE_NAMES.UI_014,
          query: {
            projectCode: submitData.value.projectCode
          }
        })
      }
    }

    const handleSubmit = async () => {
      isSubmitting.value = true

      try {
        // In real app, submit to API
        // await projectRepository.submitProject(submitData.value)

        await new Promise((resolve) => setTimeout(resolve, 1500))

        // Close modal
        hideSubmitConfirmation()

        // Show success message
        alert('申請が完了しました')

        // Navigate back to Project List (UI-010)
        router.push({ name: ROUTE_NAMES.UI_010 })
      } catch (error) {
        console.error('Failed to submit project:', error)
        errors.value.general = '申請に失敗しました'
        alert('申請に失敗しました')
      } finally {
        isSubmitting.value = false
      }
    }

    const handleExportSignboard = () => {
      // Open signboard export dialog
      showSignboardExportDialogAction()
    }

    const handleExportRASubmission = () => {
      // Export RA record for submission (FR28 Z.3.2)
      console.log('Exporting RA record (submission format)...')
      alert('RA記録（提出用）出力機能は実装中です')
      // In real app: download PDF/Excel file
    }

    const handleExportRADisplay = () => {
      // Export RA record for display (FR28 Z.3.3)
      console.log('Exporting RA record (display format)...')
      alert('RA記録（表示用）出力機能は実装中です')
      // In real app: download PDF file
    }

    const handleStepClick = (step: number) => {
      const projectCode = submitData.value.projectCode
      const raMode = submitData.value.projectSummary.raMode

      switch (step) {
        case 1:
          router.push({ name: ROUTE_NAMES.UI_012, params: { projectCode } })
          break
        case 2:
          router.push({ name: ROUTE_NAMES.UI_013, query: { projectCode } })
          break
        case 3:
          router.push({ name: ROUTE_NAMES.UI_014, query: { projectCode } })
          break
        case 4:
          if (raMode === 'FULL_RA') {
            router.push({ name: ROUTE_NAMES.UI_015, query: { projectCode, raMode } })
          }
          break
        case 5:
          if (raMode === 'FULL_RA') {
            router.push({ name: ROUTE_NAMES.UI_016_STEP5, query: { projectCode, raMode } })
          }
          break
        case 6:
          // Already here
          break
      }
    }

    return {
      // State
      submitData,
      isLoading,
      isSubmitting,
      showConfirmModal,
      showSignboardExportDialog,
      errors,

      // Computed
      isValid,
      commentLength,
      commentRemaining,
      backDestinationText,
      stepIndicators,

      // Actions
      initialize,
      loadProjectSummary,
      updateComment,
      showSubmitConfirmation,
      hideSubmitConfirmation,
      showSignboardExportDialogAction,
      hideSignboardExportDialog,
      handleCancel,
      handleSubmit,
      handleExportSignboard,
      handleExportRASubmission,
      handleExportRADisplay,
      handleStepClick
    }
  })

export const useSubmitController = createSubmitControllerStore()
export const createSubmitControllerWithDeps = createSubmitControllerStore
