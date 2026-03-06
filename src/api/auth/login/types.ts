/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

import type { User } from '@/common/entities/user.entities'
import type { AuthToken } from '@/common/entities/auth.entities'

// ==================== Params ====================

export interface LoginParams {
  email: string
  password: string
}

// ==================== DTOs ====================

export interface LoginDTO {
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
