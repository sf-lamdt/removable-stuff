/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface HandoverRequestDTO {
  cmId: string
}

// ==================== DTOs ====================

export interface HandoverResponseDTO {
  projectId: string
  projectCode: string
  previousStatus: string
  newStatus: string
  newStatusDisplay: string
  handoverTo: {
    userId: string
    fullName: string
  }
  emailSent: boolean
}
