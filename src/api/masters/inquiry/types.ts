/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface GetMasterInquiryRequestDTO {
  entityType: string
  page?: number
  limit?: number
  keyword?: string
}

// ==================== DTOs ====================

export interface GetMasterInquiryResponseDTO {
  entityType: string
  columns: string[]
  items: Record<string, unknown>[]
  meta: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
}
