/**
 * UI-021: Version History
 * Entity types
 */

export interface VersionItem {
  version: number
  createdAt: Date
  approvedAt?: Date
  pic: string // Person in charge
  constructionManager: string
  approvers: string[] // List of approver names
  status: 'DRAFT' | 'AWAITING_SUBMISSION' | 'APPROVED' | 'REJECTED' | 'COMPLETED'
}

export interface VersionHistoryState {
  projectCode: string
  projectName: string
  versions: VersionItem[]
  isLoading: boolean
  errors: Record<string, string>
}
