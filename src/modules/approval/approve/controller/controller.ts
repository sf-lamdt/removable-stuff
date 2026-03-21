/**
 * UI-031: Approve/Reject Screen
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { ApprovalProjectData, ApproverInfo, ApprovalActionData } from '../entities/entities'

interface ApprovalController {
  // State
  projectData: Ref<ApprovalProjectData | null>
  approvers: Ref<ApproverInfo[]>
  actionData: Ref<ApprovalActionData>
  isLoading: Ref<boolean>
  isSaving: Ref<boolean>
  errors: Ref<Record<string, string>>

  // Computed
  isDeleteApprovalMode: Ref<boolean>
  currentApprovalStageLabel: Ref<string>

  // Actions
  initialize: (projectCode: string) => Promise<void>
  loadApprovalData: (projectCode: string) => Promise<void>
  handleSign: () => void
  handleApprove: () => Promise<void>
  handleReject: () => Promise<void>
  handleViewVersionHistory: () => void
  handleCancel: () => void
}

interface ApprovalControllerDeps {}

const createApprovalControllerStore = (deps: ApprovalControllerDeps = {}) =>
  defineStore('approvalController', (): ApprovalController => {
    const router = useRouter()
    const route = useRoute()

    // State
    const projectData = ref<ApprovalProjectData | null>(null)
    const approvers = ref<ApproverInfo[]>([])
    const actionData = ref<ApprovalActionData>({
      approverName: '',
      approverDate: new Date(),
      comment: '',
      signature: ''
    })
    const isLoading = ref(false)
    const isSaving = ref(false)
    const errors = ref<Record<string, string>>({})

    // Computed - Check if in delete approval mode
    const isDeleteApprovalMode = computed(() => {
      const action = route.query.action
      const actionValue = Array.isArray(action) ? action[0] : action
      return actionValue === 'deleteApproval' || projectData.value?.status === 'DELETE_WAITING'
    })

    // Computed - Current approval stage label
    const currentApprovalStageLabel = computed(() => {
      if (!projectData.value) return ''
      if (isDeleteApprovalMode.value) {
        const stage = projectData.value.deleteApprovalStage
        if (stage === 'DELETE_WAITING_STAGE1') {
          return '第1段階 (承認者)'
        } else if (stage === 'DELETE_WAITING_STAGE2') {
          return '第2段階 (工事安全)'
        }
      }
      return '承認待ち'
    })

    // Actions
    const initialize = async (projectCode: string) => {
      isLoading.value = true
      errors.value = {}

      try {
        await loadApprovalData(projectCode)
      } catch (error) {
        console.error('Failed to load approval data:', error)
        errors.value.general = '承認データの読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadApprovalData = async (projectCode: string) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Check if this is delete approval mode
      const action = route.query.action
      const actionValue = Array.isArray(action) ? action[0] : action
      const isDeleteMode = actionValue === 'deleteApproval'

      // Delete approval mock data
      const deleteApprovalDataMap: Record<string, any> = {
        '25-00001': {
          projectCode: '25-00001',
          projectName: 'ABC工事 - オフィスビル新築',
          customer: 'Toyota',
          location: '東京都渋谷区',
          period: '2025-12-01 ~ 2025-12-31',
          contractAmount: 50000000,
          constructionManager: '工事太郎',
          version: 1,
          status: 'DELETE_WAITING',
          deleteRequester: '工事太郎',
          deleteRequestDate: new Date('2025-12-18'),
          deleteReason: '工事計画の変更により不要となったため',
          originalStatus: 'APPROVED',
          deleteApprovalStage: 'DELETE_WAITING_STAGE1',
          previousStageDecision: undefined
        },
        '25-00003': {
          projectCode: '25-00003',
          projectName: 'GHI工事 - マンション電気工事',
          customer: 'Panasonic',
          location: '兵庫県神戸市',
          period: '2026-01-15 ~ 2026-06-30',
          contractAmount: 45000000,
          constructionManager: '工事三郎',
          version: 1,
          status: 'DELETE_WAITING',
          deleteRequester: '工事三郎',
          deleteRequestDate: new Date('2025-12-15'),
          deleteReason: '客先からの要請により削除',
          originalStatus: 'AWAITING_SUBMISSION',
          deleteApprovalStage: 'DELETE_WAITING_STAGE2',
          previousStageDecision: {
            stage: 1,
            approverName: '承認者A',
            position: '部門長',
            result: 'APPROVED',
            date: new Date('2025-12-16T10:00:00'),
            comment: '第1段階承認しました。工事安全の承認をお願いします。'
          }
        }
      }

      // Project approval mock data
      const projectDataMap: Record<string, any> = {
        '25-00004': {
          projectCode: '25-00004',
          projectName: 'JKL工事 - データセンター新設',
          customer: 'Mazda',
          location: '大阪府大阪市',
          period: '2025-09-01 ~ 2026-03-31',
          contractAmount: 85_000_000,
          constructionManager: '工事四郎',
          version: 2,
          raMode: 'FULL_RA',
          preconditionCount: 8,
          workProcessCount: 15,
          hazardRiskCount: 12,
          submittedDate: new Date('2025-12-20'),
          cmComment:
            'データセンター新設工事です。高圧電源設備の安全対策を重点的に実施しました。リスク評価完了済みです。',
          currentApprovalStage: 1,
          previousApprovals: [
            {
              level: 1,
              approverName: '前任承認者A',
              position: '前部門長',
              result: 'APPROVED',
              date: new Date('2025-11-10T14:30:00'),
              comment: 'v1を承認しました。設計変更により再申請となりました。'
            }
          ]
        },
        '25-00005': {
          projectCode: '25-00005',
          projectName: 'MNO工事 - オフィスビル改修',
          customer: 'Honda',
          location: '埼玉県さいたま市',
          period: '2025-11-01 ~ 2026-02-28',
          contractAmount: 45_000_000,
          constructionManager: '工事五郎',
          version: 1,
          raMode: 'FULL_RA',
          preconditionCount: 5,
          workProcessCount: 8,
          hazardRiskCount: 6,
          submittedDate: new Date('2025-12-22'),
          cmComment: 'オフィスビル内装改修に伴う電気設備工事です。営業時間外の作業となります。',
          currentApprovalStage: 2,
          previousApprovals: []
        },
        '25-00006': {
          projectCode: '25-00006',
          projectName: 'PQR工事 - 工場電気設備更新',
          customer: 'Panasonic',
          location: '兵庫県神戸市',
          period: '2026-01-15 ~ 2026-06-30',
          contractAmount: 120_000_000,
          constructionManager: '工事六郎',
          version: 3,
          raMode: 'FULL_RA',
          preconditionCount: 12,
          workProcessCount: 25,
          hazardRiskCount: 20,
          submittedDate: new Date('2025-12-23'),
          cmComment:
            '工場の老朽化した電気設備を全面更新します。稼働中の工場内での作業となるため、安全対策を徹底します。',
          currentApprovalStage: 1,
          previousApprovals: [
            {
              level: 1,
              approverName: '前任承認者B',
              position: '技術部長',
              result: 'REJECTED',
              date: new Date('2025-11-25T10:00:00'),
              comment: 'リスク評価が不十分です。高圧設備周辺の安全対策を追加してください。'
            },
            {
              level: 2,
              approverName: '前任承認者C',
              position: '安全担当',
              result: 'APPROVED',
              date: new Date('2025-12-10T16:00:00'),
              comment: '追加対策確認済み。承認します。'
            }
          ]
        },
        '25-00007': {
          projectCode: '25-00007',
          projectName: 'STU工事 - 商業施設照明工事',
          customer: 'Aeon Mall',
          location: '千葉県千葉市',
          period: '2026-02-01 ~ 2026-04-30',
          contractAmount: 32_000_000,
          constructionManager: '工事七郎',
          version: 1,
          raMode: 'CUSTOMER_FILE',
          preconditionCount: 3,
          workProcessCount: 5,
          hazardRiskCount: 4,
          submittedDate: new Date('2025-12-24'),
          cmComment:
            '商業施設のLED照明への全面更新工事です。営業中の施設のため、深夜作業がメインとなります。',
          currentApprovalStage: 1,
          previousApprovals: []
        },
        '25-00008': {
          projectCode: '25-00008',
          projectName: 'VWX工事 - マンション共用部改修',
          customer: '住友不動産',
          location: '東京都品川区',
          period: '2026-03-01 ~ 2026-05-31',
          contractAmount: 28_000_000,
          constructionManager: '工事八郎',
          version: 1,
          raMode: 'FULL_RA',
          preconditionCount: 6,
          workProcessCount: 10,
          hazardRiskCount: 8,
          submittedDate: new Date('2025-12-25'),
          cmComment:
            'マンション共用部の電気設備改修工事です。居住者への配慮と安全確保を最優先します。',
          currentApprovalStage: 3,
          previousApprovals: []
        }
      }

      // Load data based on mode
      let data: any
      if (isDeleteMode) {
        data = deleteApprovalDataMap[projectCode] || {
          projectCode,
          projectName: '工事名称（データなし）',
          customer: '未設定',
          location: '未設定',
          period: '2025-01-01 ~ 2025-12-31',
          contractAmount: 0,
          constructionManager: '未設定',
          version: 1,
          status: 'DELETE_WAITING',
          deleteRequester: '未設定',
          deleteRequestDate: new Date(),
          deleteReason: '',
          originalStatus: 'APPROVED',
          deleteApprovalStage: 'DELETE_WAITING_STAGE1'
        }
        // For delete approval, no approvers array needed (handled differently)
        approvers.value = []
      } else {
        data = projectDataMap[projectCode] || {
          projectCode,
          projectName: '工事名称（データなし）',
          customer: '未設定',
          location: '未設定',
          period: '2025-01-01 ~ 2025-12-31',
          contractAmount: 0,
          constructionManager: '未設定',
          version: 1,
          status: 'SUBMITTED',
          raMode: 'FULL_RA',
          preconditionCount: 0,
          workProcessCount: 0,
          hazardRiskCount: 0,
          submittedDate: new Date(),
          cmComment: 'コメントなし',
          currentApprovalStage: 1,
          previousApprovals: []
        }

        // Mock approvers (first-approve-wins) for project approval
        approvers.value = [
          {
            level: 1,
            position: '承認者',
            name: '承認太郎',
            status: 'PENDING'
          },
          {
            level: 1,
            position: '代理承認者',
            name: '承認次郎',
            status: 'PENDING'
          },
          {
            level: 1,
            position: '代理承認者',
            name: '承認三郎',
            status: 'PENDING'
          }
        ]
      }

      projectData.value = data
    }

    const handleSign = () => {
      // Auto-fill signature with current user name and date
      actionData.value.approverName = '承認太郎' // From current user session
      actionData.value.approverDate = new Date()
      actionData.value.signature = `${actionData.value.approverName} - ${actionData.value.approverDate.toLocaleDateString('ja-JP')}`
    }

    const handleApprove = async () => {
      // v5.7: Signature removed - [承認] button serves as signature substitute
      // Auto-record approver name and timestamp
      actionData.value.approverName = '承認太郎' // From current user session
      actionData.value.approverDate = new Date()

      const isDeleteMode = isDeleteApprovalMode.value
      // Confirmation dialog is handled in view component

      isSaving.value = true
      try {
        // In real app, call API
        await new Promise((resolve) => setTimeout(resolve, 800))

        if (isDeleteMode) {
          // Delete approval logic
          const stage = projectData.value?.deleteApprovalStage
          if (stage === 'DELETE_WAITING_STAGE1') {
            // Stage 1 approval -> move to Stage 2
            alert('第1段階の承認が完了しました。工事安全への承認依頼メールを送信しました。')
          } else if (stage === 'DELETE_WAITING_STAGE2') {
            // Stage 2 approval -> project deleted
            alert(
              '削除申請が承認されました。プロジェクトを削除しました。完了メールを送信しました。'
            )
          }
        } else {
          // Project approval logic
          alert('承認しました。承認完了メールを送信しました。')
        }

        router.push({ name: ROUTE_NAMES.UI_030 })
      } catch (error) {
        console.error('Failed to approve:', error)
        alert('承認に失敗しました')
      } finally {
        isSaving.value = false
      }
    }

    const handleReject = async () => {
      // Auto-record approver name and timestamp
      actionData.value.approverName = '承認太郎' // From current user session
      actionData.value.approverDate = new Date()

      const isDeleteMode = isDeleteApprovalMode.value
      // Confirmation dialog is handled in view component

      isSaving.value = true
      try {
        // In real app, call API
        await new Promise((resolve) => setTimeout(resolve, 800))

        if (isDeleteMode) {
          // Delete rejection -> restore original status
          const originalStatus = projectData.value?.originalStatus || 'APPROVED'
          alert(`却下しました。プロジェクトのステータスを${originalStatus}に戻しました。`)
        } else {
          // Project rejection -> status = AWAITING_SUBMISSION
          alert(
            '却下しました。ステータスを申請待ちに変更しました。工事責任者にメール通知を送信しました。'
          )
        }

        router.push({ name: ROUTE_NAMES.UI_030 })
      } catch (error) {
        console.error('Failed to reject:', error)
        alert('却下に失敗しました')
      } finally {
        isSaving.value = false
      }
    }

    const handleViewVersionHistory = () => {
      if (projectData.value) {
        router.push({
          name: ROUTE_NAMES.UI_021,
          params: { projectCode: projectData.value.projectCode }
        })
      }
    }

    const handleCancel = () => {
      router.push({ name: ROUTE_NAMES.UI_030 })
    }

    return {
      projectData,
      approvers,
      actionData,
      isLoading,
      isSaving,
      errors,
      isDeleteApprovalMode,
      currentApprovalStageLabel,
      initialize,
      loadApprovalData,
      handleSign,
      handleApprove,
      handleReject,
      handleViewVersionHistory,
      handleCancel
    }
  })

export const useApprovalController = createApprovalControllerStore()
export const createApprovalControllerWithDeps = createApprovalControllerStore
