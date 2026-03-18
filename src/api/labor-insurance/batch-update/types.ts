/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface BatchUpdateInsuranceRequestDTO {
  projectIds: string[]
  insuranceStatus: string
}

// ==================== DTOs ====================

export interface BatchUpdateInsuranceResponseDTO {
  updatedCount: number
  insuranceStatus: string
}
