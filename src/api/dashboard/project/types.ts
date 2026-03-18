/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface ProjectDashboardRequestDTO {
  page?: number
  limit?: number
}

// ==================== DTOs ====================

export interface ProjectDashboardItemDTO {
  projectId: string
  projectCode: string
  projectName: string
  customerName: string
  cmName: string
  projectStartDate: string
  projectEndDate: string
  raMeetingStatus: string | null
  status: string
  statusSort: number
  updatedAt: string
}

export interface PaginationMeta {
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
}

export interface ProjectDashboardResponseDTO {
  items: ProjectDashboardItemDTO[]
  meta: PaginationMeta
}
