/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface GetMyApprovalHistoryRequestDTO {
  decisionFrom?: string
  decisionTo?: string
  decisionType?: string
  projectStatus?: string
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: string
}

// ==================== DTOs ====================

export interface MyApprovalHistoryItemDTO {
  projectId: string
  projectCode: string
  projectName: string
  decision: string
  decisionTimestamp: string
  projectStatus: string
}

export interface GetMyApprovalHistoryResponseDTO {
  items: MyApprovalHistoryItemDTO[]
  meta: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
}
