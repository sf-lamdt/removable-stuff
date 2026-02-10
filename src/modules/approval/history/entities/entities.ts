/**
 * UI-032: Approval History (v5.6)
 * Entity types for two views
 */

// View A: Project-Specific History Record
export interface ApprovalHistoryRecord {
  stage: number
  dateTime: Date
  approverName: string
  approverRole: string
  decision: 'APPROVED' | 'REJECTED' | 'PENDING'
  comment: string
  proxy: string | null // Proxy approver if applicable
  nextAction: string
}

// View B: Approver's Own History Record
export interface OwnHistoryRecord {
  projectCode: string
  projectName: string
  approvalDate: Date
  decision: 'APPROVED' | 'REJECTED' | 'PENDING'
  projectStatus: string
}

export interface ApprovalHistoryState {
  viewMode: 'project' | 'own' // View A or View B

  // View A: Project-Specific History
  projectCode: string
  projectName: string
  projectManager: string
  projectStatus: string
  records: ApprovalHistoryRecord[]

  // View B: Approver's Own History
  ownHistoryRecords: OwnHistoryRecord[]
  dateRangeFilter: {
    start: string
    end: string
  }
  decisionFilter: 'ALL' | 'APPROVED' | 'REJECTED'
  statusFilter: string

  // Common
  isLoading: boolean
  errors: Record<string, string>
}
