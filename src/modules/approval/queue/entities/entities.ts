/**
 * UI-030: Approval Queue
 * Entity types
 */

export interface ApprovalQueueItem {
  projectCode: string
  projectName: string
  constructionManager: string
  cpic: string // v5.6: CPIC (工事担当者) instead of submitter
  submittedDate: Date
  department: string
  priority?: 'HIGH' | 'NORMAL' | 'LOW'
  status?: 'PENDING' | 'IN_REVIEW'
  daysWaiting?: number
}

export interface DeleteApprovalQueueItem {
  projectCode: string
  projectName: string
  status: 'DELETE_WAITING_STAGE1' | 'DELETE_WAITING_STAGE2' // Stage 1: 承認者, Stage 2: 工事安全
  deleteRequester: string
  requestDate: Date
  deleteReason: string
}

export interface ApprovalQueueFilters {
  projectCode: string // 工事コード (partial match)
  startDate: string // 申請日 FROM
  endDate: string // 申請日 TO
  department: string // 部署
  constructionManager: string // 工事責任者
}

export interface ApprovalQueueState {
  projectItems: ApprovalQueueItem[]
  deleteItems: DeleteApprovalQueueItem[]
  filters: ApprovalQueueFilters
  isLoading: boolean
  errors: Record<string, string>
}
