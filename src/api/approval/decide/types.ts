/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface ApproveRequestDTO {
  decisionComment?: string
}

export interface RejectRequestDTO {
  decisionComment: string
}

// ==================== DTOs ====================

export interface ApprovalDecisionResponseDTO {
  projectId: string
  versionId: string
  status: string
  decision: string
  decidedBy: string
  decidedByRole: string
  decisionTimestamp: string
  isBaseline?: boolean
}
