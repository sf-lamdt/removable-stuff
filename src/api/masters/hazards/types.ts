/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface GetHazardsRequestDTO {
  majorCategoryId?: string
  mediumCategoryId?: string
  q?: string
  active?: boolean
}

// ==================== DTOs ====================

export interface HazardFactorDTO {
  hazardFactorId: string
  hazardFactorCode: string
  hazardFactorName: string
  defaultRiskPoint: number
  defaultRiskPosition: number
  displayOrder: number
  isActive: boolean
}

export interface MinorCategoryDTO {
  minorCategoryId: string
  minorCategoryName: string
  displayOrder: number
  isActive: boolean
  hazardFactors: HazardFactorDTO[]
}

export interface MediumCategoryDTO {
  mediumCategoryId: string
  mediumCategoryName: string
  displayOrder: number
  minorCategories: MinorCategoryDTO[]
}

export interface MajorCategoryDTO {
  majorCategoryId: string
  majorCategoryName: string
  displayOrder: number
  mediumCategories: MediumCategoryDTO[]
}

export interface GetHazardsResponseDTO {
  majorCategories: MajorCategoryDTO[]
}
