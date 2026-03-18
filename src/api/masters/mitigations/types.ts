/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface GetMitigationsRequestDTO {
  minorCategoryId?: string
  mediumCategoryId?: string
  majorCategoryId?: string
  isCustom?: boolean
  q?: string
  active?: boolean
}

// ==================== DTOs ====================

export interface MitigationCategoryDTO {
  majorCategoryId: string
  majorCategoryName: string
  mediumCategoryId: string
  mediumCategoryName: string
  minorCategoryId: string
  minorCategoryName: string
}

export interface MitigationItemDTO {
  measureId: string
  measureCode: string
  measureName: string
  mitigationMethod: string
  effectivenessRating: number
  isCustom: boolean
  category: MitigationCategoryDTO | null
}

export interface GetMitigationsResponseDTO {
  items: MitigationItemDTO[]
}
