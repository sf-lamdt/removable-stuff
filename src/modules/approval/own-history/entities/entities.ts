/**
 * Own Approval History - Entity types
 */
import type { ProjectStatus } from '../../../project/detail/entities/entities'

export type ApprovalDecision = 'APPROVED' | 'REJECTED'

export interface OwnApprovalHistoryItem {
  projectCode: string
  projectName: string
  approvedAt: Date
  decision: ApprovalDecision
  projectStatus: ProjectStatus
}

export interface OwnApprovalHistoryFilters {
  dateFrom: string | null
  dateTo: string | null
  decision: ApprovalDecision | 'ALL'
  status: ProjectStatus | 'ALL'
}

export interface OwnApprovalHistoryState {
  items: OwnApprovalHistoryItem[]
  filters: OwnApprovalHistoryFilters
  isLoading: boolean
}
