/**
 * DOMAIN ENTITIES — App Shell (P-08-00)
 *
 * Domain types for the application shell:
 * - AppShellUser: current authenticated user (from API-01-04)
 * - AppShellMenuItem: left menu item
 * - FontSize: font size preference
 */

import type { RoleCode } from '@/common/const/constants'

// ==================== User ====================

export interface AppShellUser {
  userId: string
  email: string
  fullName: string
  userRole: RoleCode
  deptCode: string
  deptName: string
}

// ==================== Font Size ====================

export type FontSize = 'small' | 'medium' | 'large'

export const FONT_SIZE_SCALE: Record<FontSize, string> = {
  small: '85%',
  medium: '100%',
  large: '120%'
}

// ==================== Menu ====================

export type MenuItemId =
  | 'menu_home'
  | 'menu_projects'
  | 'menu_approval'
  | 'menu_history'
  | 'menu_route'
  | 'menu_ra_meeting'
  | 'menu_reminder'
  | 'menu_ra_master'
  | 'menu_safety_report'
  | 'menu_kanban'
  | 'menu_insurance'
  | 'menu_personnel'
  | 'menu_batch_report'
  | 'menu_admin'
  | 'menu_sync'
  | 'menu_safety_analytics'

export interface MenuBadge {
  count: number
  color: string
}

export interface AppShellMenuItem {
  id: MenuItemId
  title: string
  routeName: string
  icon: string
  visible: boolean
  badge?: MenuBadge
}

// ==================== Role Display ====================

export const ROLE_DISPLAY_LABELS: Record<RoleCode, string> = {
  INPUT_USER: '工事担当者',
  CONSTRUCTION_MANAGER: '工事責任者',
  APPROVER: '承認者',
  OFFICER: '工事安全',
  AFFAIRS: '総務',
  ADMINISTRATOR: '管理者'
}

// ==================== DTO Mapping ====================

import type { GetCurrentUserResponseDTO } from '@/api/auth/me/types'

export function mapDtoToAppShellUser(dto: GetCurrentUserResponseDTO): AppShellUser {
  return {
    userId: dto.user_id,
    email: dto.email,
    fullName: dto.full_name,
    userRole: dto.user_role as RoleCode,
    deptCode: dto.dept_code,
    deptName: dto.dept_name
  }
}
