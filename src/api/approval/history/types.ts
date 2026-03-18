/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== DTOs ====================

export interface ApprovalHistoryEntryDTO {
  workflowId: string
  versionNumber: number
  action: string
  actorName: string
  actorRole: string
  actorPosition: string
  actorDeptName: string
  comment: string | null
  timestamp: string
}

export interface ApprovalHistoryResponseDTO {
  projectId: string
  projectCode: string
  projectName: string
  cmName: string
  status: string
  approvalHistory: ApprovalHistoryEntryDTO[]
  deleteHistory: ApprovalHistoryEntryDTO[] | null
}
