/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface SsoLoginRequestDTO {
  samlResponse: string
  relayState?: string
  force?: boolean
}

// ==================== DTOs ====================

export interface SsoLoginResponseDTO {
  accessToken: string
  refreshToken: string
  tokenType: string
  expiresIn: number
  user: {
    userId: string
    email: string
    fullName: string
    userRole: string
    deptCode: string
    deptName: string
  }
  redirectUrl: string
}
