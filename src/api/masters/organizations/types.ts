/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface GetOrganizationsRequestDTO {
  format?: string
  level?: number
  parentCode?: string
  active?: boolean
  q?: string
}

// ==================== DTOs ====================

export interface OrganizationItemDTO {
  orgId: string
  deptCode: string
  deptName: string
  parentDeptCode: string | null
  deptLevel: number
  path: string
  depth: number
  isActive: boolean
}

export interface GetOrganizationsResponseDTO {
  items: OrganizationItemDTO[]
  total: number
}
