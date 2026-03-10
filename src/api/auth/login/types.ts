/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface LoginRequestDTO {
  email: string
  password: string
}

// Aliases for backward compatibility
export type LoginParams = LoginRequestDTO
export type LoginDTO = LoginResponseDTO

// ==================== DTOs ====================

export interface LoginResponseDTO {
  user: {
    userId: string
    fullName: string
    email: string
    role: string
    roleDisplay: string
    departmentCode: string
    departmentName: string
    redirectTo: string
  }
  accessToken: string
  refreshToken: string
  expiresIn: number
}
