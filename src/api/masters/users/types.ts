/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface SearchUsersRequestDTO {
  q: string
  userRole?: string
  deptCode?: string
  limit?: number
}

// ==================== DTOs ====================

export interface MasterUserItemDTO {
  userId: string
  fullName: string
  email: string
  phone: string
  userRole: string
  deptCode: string
  deptName: string
}

export interface SearchUsersResponseDTO {
  items: MasterUserItemDTO[]
}
