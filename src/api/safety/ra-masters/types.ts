/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface GetRaMastersRequestDTO {
  tab: string
  page?: number
  limit?: number
  majorCategory?: string
  keyword?: string
}

// ==================== DTOs ====================

export interface HazardMasterItemDTO {
  hazardFactorId: string
  hazardFactorCode: string
  majorCategoryName: string
  mediumCategoryName: string
  minorCategoryName: string
  hazardFactorName: string
  defaultSeverity: number
  defaultProbability: number
}

export interface MitigationMasterItemDTO {
  measureId: string
  measureCode: string
  majorCategoryName: string
  mediumCategoryName: string
  minorCategoryName: string
  measureName: string
  mitigationMethod: string
  effectivenessRating: number
}

export interface GetRaMastersResponseDTO {
  tab: string
  items: (HazardMasterItemDTO | MitigationMasterItemDTO)[]
  meta: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
}
