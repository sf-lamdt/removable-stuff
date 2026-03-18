/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface SafetyDashboardRequestDTO {
  page?: number
  limit?: number
  riskFlags?: string
  worker10Plus?: boolean
}

// ==================== DTOs ====================

export interface SafetyDashboardItemDTO {
  projectId: string
  projectCode: string
  projectName: string
  cmName: string
  raMeetingStatus: string
  projectStartDate: string
  status: string
  riskFlags: string[]
  hasWorker10Plus: boolean
}

export interface SafetyDashboardResponseDTO {
  summary: {
    raNotDoneCount: number
  }
  items: SafetyDashboardItemDTO[]
  meta: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
}
