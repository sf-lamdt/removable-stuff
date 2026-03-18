/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface GetUsersRequestDTO {
  page?: number
  limit?: number
  name?: string
  email?: string
  deptName?: string
  role?: string
  status?: string
}

export interface CreateUserRequestDTO {
  userCode: string
  fullName: string
  fullNameKana: string
  email: string
  orgId: string
  userRole: string
  phone?: string
  supervisorId?: string
  notes?: string | null
}

export interface UpdateUserRequestDTO {
  fullName?: string
  fullNameKana?: string
  email?: string
  orgId?: string
  userRole?: string
  phone?: string
  supervisorId?: string | null
  notes?: string | null
  isActive?: boolean
}

// ==================== DTOs ====================

export interface UserItemDTO {
  userId: string
  userCode: string
  fullName: string
  fullNameKana: string | null
  email: string
  orgId: string
  deptCode: string
  deptName: string
  userRole: string
  phone: string | null
  supervisorId: string | null
  isActive: boolean
  lastLoginAt: string | null
}

export interface GetUsersResponseDTO {
  items: UserItemDTO[]
  meta: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
}

export interface CreateUserResponseDTO {
  userId: string
  userCode: string
  fullName: string
  fullNameKana: string
  email: string
  userRole: string
  isActive: boolean
  createdAt: string
}

export interface UpdateUserResponseDTO {
  userId: string
  userCode: string
  fullName: string
  fullNameKana: string
  email: string
  userRole: string
  isActive: boolean
  updatedAt: string
}

export interface DeactivateUserResponseDTO {
  userId: string
  userCode: string
  isActive: boolean
  updatedAt: string
}

export interface ImportUsersValidateResponseDTO {
  uploadSessionId: string
  totalRows: number
  validRows: number
  errorRows: number
  errors: Array<{ row: number; field: string; value: string; error: string }>
  preview: Array<{
    row: number
    userCode: string
    fullName: string
    email: string
    deptCode: string
    userRole: string
    status: string
  }>
}

export interface ImportUsersConfirmResponseDTO {
  createdCount: number
  skippedCount: number
  errors: Array<{ row: number; field: string; value: string; error: string }>
}
