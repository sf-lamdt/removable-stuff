/**
 * Role-based Access Control Utility
 * Checks if user has permission to access certain features
 */

import { STORAGE_KEYS } from '@/common/const/constants'
import type { User } from '@/common/entities/user.entities'

export const ROLES = {
  INPUT_USER: 'INPUT_USER',
  CONSTRUCTION_MANAGER: 'CONSTRUCTION_MANAGER',
  APPROVER: 'APPROVER', // Generic approver role
  APPROVER_L1: 'APPROVER_L1',
  APPROVER_L2: 'APPROVER_L2',
  APPROVER_L3: 'APPROVER_L3',
  OFFICE: 'OFFICER', // Office staff - can edit org hierarchy
  SAFETY_OFFICER: 'OFFICER', // Safety officer - can export Excel
  AFFAIRS: 'AFFAIRS', // General Affairs - can manage labor insurance
  ADMIN: 'ADMINISTRATOR'
} as const

export type RoleName = (typeof ROLES)[keyof typeof ROLES]

/**
 * Get current user from localStorage
 */
const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem(STORAGE_KEYS.USER)
  if (!userStr) return null

  try {
    return JSON.parse(userStr) as User
  } catch {
    return null
  }
}

/**
 * Check if current user has any of the specified roles
 */
export const hasAnyRole = (roles: RoleName[]): boolean => {
  const user = getCurrentUser()
  const userRoles = user?.roles || []
  return roles.some((role) => userRoles.includes(role))
}

/**
 * Check if current user has a specific role
 */
export const hasRole = (role: RoleName): boolean => {
  return hasAnyRole([role])
}

/**
 * Check if user is INPUT_USER (lowest permission level)
 */
export const isInputUser = (): boolean => {
  return hasRole(ROLES.INPUT_USER)
}

/**
 * Check if user can access advanced RA steps (Step 3, 4, 5)
 * INPUT_USER can only access Step 1 & 2
 */
export const canAccessAdvancedRASteps = (): boolean => {
  // INPUT_USER cannot access Step 3+
  if (isInputUser()) {
    return false
  }

  // All other roles can access
  return true
}

/**
 * Check if user can approve projects
 */
export const canApprove = (): boolean => {
  return hasAnyRole([ROLES.APPROVER_L1, ROLES.APPROVER_L2, ROLES.APPROVER_L3, ROLES.ADMIN])
}

/**
 * Check if user is admin
 */
export const isAdmin = (): boolean => {
  return hasRole(ROLES.ADMIN)
}

/**
 * Check if user is an approver (any level)
 */
export const isApprover = (): boolean => {
  const user = getCurrentUser()
  const userRoles = user?.roles || []

  // Check if user has APPROVER role (generic) or specific level (L1/L2/L3)
  const approverRoles: string[] = [
    ROLES.APPROVER,
    ROLES.APPROVER_L1,
    ROLES.APPROVER_L2,
    ROLES.APPROVER_L3
  ]
  const isApproverRole = userRoles.some((role: string) => approverRoles.includes(role))

  return isApproverRole
}

/**
 * Check if user is office staff (can edit org hierarchy)
 */
export const isOffice = (): boolean => {
  return hasRole(ROLES.OFFICE)
}

/**
 * Check if user can export Excel (SAFETY_OFFICER or ADMIN)
 */
export const canExportExcel = (): boolean => {
  return hasAnyRole([ROLES.SAFETY_OFFICER, ROLES.ADMIN])
}

/**
 * Check if user can create projects (PIC, CM, Approver, SO, Admin - not GA)
 * PIC = INPUT_USER, CM = CONSTRUCTION_MANAGER, SO = SAFETY_OFFICER
 */
export const canCreateProject = (): boolean => {
  return hasAnyRole([
    ROLES.INPUT_USER,
    ROLES.CONSTRUCTION_MANAGER,
    ROLES.APPROVER,
    ROLES.APPROVER_L1,
    ROLES.APPROVER_L2,
    ROLES.APPROVER_L3,
    ROLES.ADMIN,
    ROLES.OFFICE
  ])
}

/**
 * Check if user is GA (General Affairs)
 */
export const isGA = (): boolean => {
  return hasRole(ROLES.AFFAIRS)
}
