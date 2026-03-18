/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface GetPendingApprovalsRequestDTO {
  tab?: string
  deleteStage?: string
  projectCode?: string
  submittedFrom?: string
  submittedTo?: string
  deptName?: string
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: string
}

// ==================== DTOs ====================

export interface ProjectPendingItemDTO {
  projectId: string
  projectCode: string
  projectName: string
  cmName: string
  cpicName: string
  submittedAt: string
  deptName: string
  submissionCount: number
}

export interface DeletePendingItemDTO {
  projectId: string
  projectCode: string
  projectName: string
  deleteWorkflowId: string
  currentStage: string
  requesterName: string
  requestedAt: string
  deleteReason: string
  originalStatus: string
}

export interface GetPendingApprovalsResponseDTO {
  items: (ProjectPendingItemDTO | DeletePendingItemDTO)[]
  meta: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
}
