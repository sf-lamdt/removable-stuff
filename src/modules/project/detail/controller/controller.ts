/**
 * SC-03-08: Project Detail View (formerly UI-018)
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { ProjectDetail, ApprovalHistoryItem, AttachmentFile } from '../entities/entities'
import { getActionPermissions } from '../consts/detail.constants'
import { isGA } from '@/common/utils/rolePermissions'

interface DetailController {
  // State
  projectDetail: Ref<ProjectDetail | null>
  approvalHistory: Ref<ApprovalHistoryItem[]>
  attachments: Ref<AttachmentFile[]>
  isLoading: Ref<boolean>
  errors: Ref<Record<string, string>>

  // Computed
  actionPermissions: Ref<any>
  hasMultipleVersions: Ref<boolean>

  // Actions
  initialize: (projectCode: string, version?: number) => Promise<void>
  loadProjectDetail: (projectCode: string, version?: number) => Promise<void>
  handleEdit: () => void
  handleDelete: () => void
  handleSubmit: () => void
  handleComplete: () => void
  handleViewVersionHistory: () => void
  handleViewApprovalHistory: () => void
}

interface DetailControllerDeps {
  // For future repository injection
}

const createDetailControllerStore = (deps: DetailControllerDeps = {}) =>
  defineStore('projectDetailController', (): DetailController => {
    const router = useRouter()

    // State
    const projectDetail = ref<ProjectDetail | null>(null)
    const approvalHistory = ref<ApprovalHistoryItem[]>([])
    const attachments = ref<AttachmentFile[]>([])
    const isLoading = ref(false)
    const errors = ref<Record<string, string>>({})

    // Computed
    const actionPermissions = computed(() => {
      if (!projectDetail.value) return null
      return getActionPermissions(projectDetail.value.status, isGA())
    })

    const hasMultipleVersions = computed(() => {
      return projectDetail.value ? projectDetail.value.version > 1 : false
    })

    // Actions
    const initialize = async (projectCode: string, version?: number) => {
      isLoading.value = true
      errors.value = {}

      try {
        await loadProjectDetail(projectCode, version)
      } catch (error) {
        console.error('Failed to load project detail:', error)
        errors.value.general = 'プロジェクト詳細の読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadProjectDetail = async (projectCode: string, version?: number) => {
      // In real app, load from API
      // const data = await projectRepository.getProjectDetail(projectCode)

      // Simulate API call with mock data
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Import mock data
      const {
        MOCK_PROJECT_DRAFT,
        MOCK_PROJECT_AWAITING_SUBMISSION,
        MOCK_PROJECT_SUBMITTED,
        MOCK_PROJECT_APPROVED,
        MOCK_PROJECT_APPROVED_V1,
        MOCK_PROJECT_APPROVED_V2,
        MOCK_PROJECT_COMPLETED,
        MOCK_PROJECT_COMPLETED_OLD,
        MOCK_PROJECT_DELETE_WAITING,
        MOCK_PROJECT_DELETED,
        MOCK_PROJECT_APPROVED_STANDARD_RA,
        MOCK_PROJECT_APPROVED_CLIENT_RA,
        MOCK_APPROVAL_HISTORY_SUBMITTED,
        MOCK_APPROVAL_HISTORY_APPROVED,
        MOCK_APPROVAL_HISTORY_COMPLETED,
        MOCK_ATTACHMENTS
      } = await import('../consts/mock-data.constants')

      // Map projectCode to mock data
      let mockData: any = null

      switch (projectCode) {
        case 'K2025-001':
          mockData = {
            project: MOCK_PROJECT_DRAFT,
            approvalHistory: [],
            attachments: MOCK_ATTACHMENTS
          }
          break
        case 'K2025-002':
          mockData = {
            project: MOCK_PROJECT_AWAITING_SUBMISSION,
            approvalHistory: [],
            attachments: MOCK_ATTACHMENTS
          }
          break
        case 'K2025-003':
          mockData = {
            project: MOCK_PROJECT_COMPLETED,
            approvalHistory: MOCK_APPROVAL_HISTORY_COMPLETED,
            attachments: MOCK_ATTACHMENTS
          }
          break
        case 'K2025-004':
          // K2025-004 has multiple versions (v1, v2, v3)
          // Load specific version if requested, otherwise load latest (v3)
          if (version === 1) {
            mockData = {
              project: MOCK_PROJECT_APPROVED_V1,
              approvalHistory: MOCK_APPROVAL_HISTORY_APPROVED,
              attachments: MOCK_ATTACHMENTS
            }
          } else if (version === 2) {
            mockData = {
              project: MOCK_PROJECT_APPROVED_V2,
              approvalHistory: MOCK_APPROVAL_HISTORY_APPROVED,
              attachments: MOCK_ATTACHMENTS
            }
          } else {
            // Default to latest version (v3)
            mockData = {
              project: MOCK_PROJECT_APPROVED,
              approvalHistory: MOCK_APPROVAL_HISTORY_APPROVED,
              attachments: MOCK_ATTACHMENTS
            }
          }
          break
        case 'K2025-005':
          mockData = {
            project: MOCK_PROJECT_SUBMITTED,
            approvalHistory: MOCK_APPROVAL_HISTORY_SUBMITTED,
            attachments: MOCK_ATTACHMENTS
          }
          break
        case 'K2024-098':
          mockData = {
            project: MOCK_PROJECT_COMPLETED_OLD,
            approvalHistory: MOCK_APPROVAL_HISTORY_COMPLETED,
            attachments: MOCK_ATTACHMENTS
          }
          break
        case 'K2025-006':
          mockData = {
            project: MOCK_PROJECT_DELETE_WAITING,
            approvalHistory: MOCK_APPROVAL_HISTORY_SUBMITTED,
            attachments: MOCK_ATTACHMENTS
          }
          break
        case 'K2024-099':
          mockData = {
            project: MOCK_PROJECT_DELETED,
            approvalHistory: MOCK_APPROVAL_HISTORY_APPROVED,
            attachments: MOCK_ATTACHMENTS
          }
          break
        case 'K2025-007':
          // Test project for Scenario A: Standard RA (FULL_RA) - 1 file output
          mockData = {
            project: MOCK_PROJECT_APPROVED_STANDARD_RA,
            approvalHistory: MOCK_APPROVAL_HISTORY_APPROVED,
            attachments: MOCK_ATTACHMENTS
          }
          break
        case 'K2025-008':
          // Test project for Scenario B: Client RA (CUSTOMER_FILE) - 2 files output
          mockData = {
            project: MOCK_PROJECT_APPROVED_CLIENT_RA,
            approvalHistory: MOCK_APPROVAL_HISTORY_APPROVED,
            attachments: MOCK_ATTACHMENTS
          }
          break
        default:
          // Fallback to DRAFT for unknown codes
          mockData = {
            project: { ...MOCK_PROJECT_DRAFT, projectCode },
            approvalHistory: [],
            attachments: MOCK_ATTACHMENTS
          }
      }

      // Set project detail (version handling is done in switch case for K2025-004)
      projectDetail.value = mockData.project

      approvalHistory.value = mockData.approvalHistory
      attachments.value = mockData.attachments
    }

    const handleEdit = () => {
      if (!projectDetail.value) return

      const permissions = getActionPermissions(projectDetail.value.status)

      if (permissions.canCreateVersion) {
        // Edit approved project creates new version → SC-03-10
        router.push({
          name: ROUTE_NAMES.SC_03_10,
          params: { projectCode: projectDetail.value.projectCode }
        })
      } else if (permissions.canEdit) {
        // Edit draft/awaiting/rejected → SC-03-09
        router.push({
          name: ROUTE_NAMES.SC_03_09,
          params: { projectCode: projectDetail.value.projectCode }
        })
      }
    }

    const handleDelete = () => {
      // Show delete confirmation dialog
      // In real app, open DL-03-03 (Delete Confirmation)
      if (confirm('このプロジェクトを削除しますか？')) {
        console.log('Delete project:', projectDetail.value?.projectCode)
        // Navigate back to list after delete
        router.push({ name: ROUTE_NAMES.SC_03_01 })
      }
    }

    const handleSubmit = () => {
      // Navigate to submit confirmation
      router.push({
        name: ROUTE_NAMES.UI_017,
        query: {
          projectCode: projectDetail.value?.projectCode,
          raMode: projectDetail.value?.raMode
        }
      })
    }

    const handleComplete = () => {
      // Show completion confirmation dialog
      // In real app, open DL-06-03 (Completion Registration)
      if (confirm('このプロジェクトを完了登録しますか？')) {
        console.log('Complete project:', projectDetail.value?.projectCode)
        alert('プロジェクトを完了登録しました')
        // Reload to update status
        if (projectDetail.value) {
          void initialize(projectDetail.value.projectCode)
        }
      }
    }

    const handleViewVersionHistory = () => {
      // Navigate to version history → DL-03-02 (Modal - removed page)
      // For now, navigate to project detail which has version history modal
      router.push({
        name: ROUTE_NAMES.SC_03_08,
        params: { projectCode: projectDetail.value?.projectCode }
      })
    }

    const handleViewApprovalHistory = () => {
      // Navigate to approval history → SC-04-03
      router.push({
        name: ROUTE_NAMES.SC_04_03,
        params: { projectCode: projectDetail.value?.projectCode }
      })
    }

    return {
      // State
      projectDetail,
      approvalHistory,
      attachments,
      isLoading,
      errors,

      // Computed
      actionPermissions,
      hasMultipleVersions,

      // Actions
      initialize,
      loadProjectDetail,
      handleEdit,
      handleDelete,
      handleSubmit,
      handleComplete,
      handleViewVersionHistory,
      handleViewApprovalHistory
    }
  })

export const useProjectDetailController = createDetailControllerStore()
export const createDetailControllerWithDeps = createDetailControllerStore
