/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface SubmitApprovalRequestDTO {
  submissionComment: string
}

// ==================== DTOs ====================

export interface ApproverInfoDTO {
  userId: string
  fullName: string
  position: string
  deptName: string
  notify: boolean
}

export interface SubmitApprovalResponseDTO {
  projectId: string
  versionId: string
  workflowId: string
  requestNumber: number
  status: string
  submittedAt: string
  submissionCount: number
  approvalRoute: {
    approver: ApproverInfoDTO
    deputyLevel1: ApproverInfoDTO | null
    deputyLevel2: ApproverInfoDTO | null
  }
}
