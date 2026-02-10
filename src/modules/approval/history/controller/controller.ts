/**
 * UI-032: Approval History
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { goBackHelper } from '@/common/composables/useGoBack'
import type { ApprovalHistoryRecord, OwnHistoryRecord } from '../entities/entities'
import { MOCK_APPROVAL_HISTORY, MOCK_OWN_HISTORY } from '../consts/history.constants'

interface ApprovalHistoryController {
  // State
  viewMode: Ref<'project' | 'own'>
  projectCode: Ref<string>
  projectName: Ref<string>
  projectManager: Ref<string>
  projectStatus: Ref<string>
  records: Ref<ApprovalHistoryRecord[]>
  ownHistoryRecords: Ref<OwnHistoryRecord[]>
  isLoading: Ref<boolean>
  isExporting: Ref<boolean>
  errors: Ref<Record<string, string>>
  dateRangeFilter: Ref<{ start: string; end: string }>
  decisionFilter: Ref<string>
  statusFilter: Ref<string>

  // Actions
  initialize: (projectCode: string) => Promise<void>
  initializeOwnHistory: () => Promise<void>
  loadApprovalHistory: (projectCode: string) => Promise<void>
  handleExportPDF: () => Promise<void>
  handleProjectClick: (projectCode: string) => void
  applyFilters: () => void
  handleBack: () => void
}

interface ApprovalHistoryControllerDeps {}

const createApprovalHistoryControllerStore = (deps: ApprovalHistoryControllerDeps = {}) =>
  defineStore('approvalHistoryController', (): ApprovalHistoryController => {
    const router = useRouter()

    // State
    const viewMode = ref<'project' | 'own'>('project')
    const projectCode = ref('')
    const projectName = ref('')
    const projectManager = ref('')
    const projectStatus = ref('')
    const records = ref<ApprovalHistoryRecord[]>([])
    const ownHistoryRecords = ref<OwnHistoryRecord[]>([])
    const isLoading = ref(false)
    const isExporting = ref(false)
    const errors = ref<Record<string, string>>({})
    const dateRangeFilter = ref({ start: '', end: '' })
    const decisionFilter = ref('ALL')
    const statusFilter = ref('ALL')

    // Actions
    const initialize = async (code: string) => {
      viewMode.value = 'project'
      isLoading.value = true
      errors.value = {}

      try {
        await loadApprovalHistory(code)
      } catch (error) {
        console.error('Failed to load approval history:', error)
        errors.value.general = '承認履歴の読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadApprovalHistory = async (code: string) => {
      // In real app, load from API
      // const data = await approvalRepository.getHistory(code)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      projectCode.value = code
      projectName.value = 'GHI工事' // Mock
      projectManager.value = '山田太郎' // Mock
      projectStatus.value = '承認済' // Mock
      records.value = MOCK_APPROVAL_HISTORY
    }

    const initializeOwnHistory = async () => {
      viewMode.value = 'own'
      isLoading.value = true
      errors.value = {}

      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500))
        ownHistoryRecords.value = MOCK_OWN_HISTORY
      } catch (error) {
        console.error('Failed to load own history:', error)
        errors.value.general = '承認履歴の読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const handleProjectClick = (code: string) => {
      router.push({
        name: ROUTE_NAMES.UI_032,
        params: { projectCode: code }
      })
    }

    const applyFilters = () => {
      // Filter logic - reload data with filters
      if (viewMode.value === 'project' && projectCode.value) {
        void loadApprovalHistory(projectCode.value)
      } else {
        void initializeOwnHistory()
      }
    }

    const handleExportPDF = async () => {
      isExporting.value = true

      try {
        // In real app, generate and download PDF
        await new Promise((resolve) => setTimeout(resolve, 1000))

        alert('PDF出力機能は未実装です')
      } catch (error) {
        console.error('Failed to export PDF:', error)
        alert('PDF出力に失敗しました')
      } finally {
        isExporting.value = false
      }
    }

    const handleBack = () => {
      // If we have a project code, navigate back to project detail
      if (projectCode.value) {
        router.push({
          name: ROUTE_NAMES.UI_016,
          params: { projectCode: projectCode.value }
        })
      } else {
        // Otherwise, use helper to go back in history or fallback to dashboard
        goBackHelper(router, ROUTE_NAMES.DASHBOARD)
      }
    }

    return {
      viewMode,
      projectCode,
      projectName,
      projectManager,
      projectStatus,
      records,
      ownHistoryRecords,
      isLoading,
      isExporting,
      errors,
      dateRangeFilter,
      decisionFilter,
      statusFilter,
      initialize,
      initializeOwnHistory,
      loadApprovalHistory,
      handleExportPDF,
      handleProjectClick,
      applyFilters,
      handleBack
    }
  })

export const useApprovalHistoryController = createApprovalHistoryControllerStore()
export const createApprovalHistoryControllerWithDeps = createApprovalHistoryControllerStore
