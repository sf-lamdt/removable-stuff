/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface LaborInsuranceDashboardRequestDTO {
  page?: number
  limit?: number
  fiscalYear?: number
  deptCode?: string
  insuranceStatus?: string
  workTypeId?: string
  completionStatus?: string
}

// ==================== DTOs ====================

export interface LaborInsuranceDashboardItemDTO {
  projectId: string
  projectCode: string
  projectName: string
  customerName: string
  contractAmount: number
  projectStartDate: string
  projectEndDate: string
  insuranceStatus: string
  workTypeId: string
  workTypeName: string
}

export interface LaborInsuranceDashboardResponseDTO {
  fiscalYear: number
  items: LaborInsuranceDashboardItemDTO[]
  meta: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
}
