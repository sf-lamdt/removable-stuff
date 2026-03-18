/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== DTOs ====================

export interface WorkTypeItemDTO {
  workTypeId: string
  workTypeName: string
  insuranceCode: string
  laborCostRatio: number
  category: string
  effectiveDate: string
}

export interface GetWorkTypesResponseDTO {
  items: WorkTypeItemDTO[]
}
