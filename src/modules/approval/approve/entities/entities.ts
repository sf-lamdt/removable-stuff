/**
 * UI-031: Approve/Reject Screen
 * Entity types
 */

export interface ApprovalProjectData {
  projectCode: string
  projectName: string
  customer: string
  location: string
  period: string
  contractAmount: number
  constructionManager: string
  version: number

  // Status to determine mode
  status?: 'SUBMITTED' | 'DELETE_WAITING'

  // RA info (for SUBMITTED mode)
  raMode?: 'FULL_RA' | 'CUSTOMER_FILE'
  preconditionCount?: number
  workProcessCount?: number
  hazardRiskCount?: number
  mitigationCount?: number
  attachmentCount?: number

  // Submission data (for SUBMITTED mode)
  submittedDate?: Date
  cmComment?: string
  currentApprovalStage?: number

  // Previous approval history (if any)
  previousApprovals?: PreviousApproval[]

  // Delete request info (for DELETE_WAITING mode)
  deleteRequester?: string
  deleteRequestDate?: Date
  deleteReason?: string
  originalStatus?: 'AWAITING_SUBMISSION' | 'APPROVED'
  deleteApprovalStage?: 'DELETE_WAITING_STAGE1' | 'DELETE_WAITING_STAGE2'
  previousStageDecision?: {
    stage: number
    approverName: string
    position: string
    result: 'APPROVED' | 'REJECTED'
    date?: Date
    comment?: string
  }
}

export interface PreviousApproval {
  level: number
  approverName: string
  position: string
  result: 'APPROVED' | 'REJECTED' | 'PENDING'
  date?: Date
  comment?: string
}

export interface ApproverInfo {
  level: number
  position: string
  name: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  approvedAt?: Date
  comment?: string
}

export interface ApprovalActionData {
  approverName: string
  approverDate: Date
  comment: string
  signature: string
}

export interface ApprovalState {
  projectData: ApprovalProjectData | null
  approvers: ApproverInfo[]
  actionData: ApprovalActionData
  isLoading: boolean
  isSaving: boolean
  errors: Record<string, string>
}
