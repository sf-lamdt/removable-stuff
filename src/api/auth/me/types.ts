/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== DTOs ====================

export interface CurrentUserResponseDTO {
  userId: string
  email: string
  fullName: string
  userRole: string
  deptCode: string
  deptName: string
}
