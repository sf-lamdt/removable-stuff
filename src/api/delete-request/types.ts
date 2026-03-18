/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface DeleteRequestDTO {
  deleteReason: string
}

export interface StageDecisionRequestDTO {
  comment?: string
}

export interface StageRejectRequestDTO {
  comment: string
}

// ==================== DTOs ====================

export interface DeleteRequestResponseDTO {
  projectId: string
  deleteWorkflowId: string
  workflowStatus: string
  originalStatus: string
  status: string
  requestedAt: string
}

export interface Stage1ApproveResponseDTO {
  projectId: string
  deleteWorkflowId: string
  workflowStatus: string
  stage1Decision: string
  stage1DecidedBy: string
  stage1DecidedAt: string
}

export interface Stage1RejectResponseDTO {
  projectId: string
  deleteWorkflowId: string
  workflowStatus: string
  stage1Decision: string
  stage1DecidedBy: string
  stage1DecidedAt: string
  status: string
  rejectionCount: number
}

export interface Stage2ApproveResponseDTO {
  projectId: string
  deleteWorkflowId: string
  workflowStatus: string
  stage2Decision: string
  stage2DecidedBy: string
  stage2DecidedAt: string
  status: string
  completedAt: string
}

export interface Stage2RejectResponseDTO {
  projectId: string
  deleteWorkflowId: string
  workflowStatus: string
  stage2Decision: string
  stage2DecidedBy: string
  stage2DecidedAt: string
  status: string
  rejectionCount: number
}
