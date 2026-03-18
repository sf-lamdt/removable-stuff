/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface RefreshRequestDTO {
  refreshToken: string
}

// ==================== DTOs ====================

export interface RefreshResponseDTO {
  accessToken: string
  refreshToken: string
  tokenType: string
  expiresIn: number
}
