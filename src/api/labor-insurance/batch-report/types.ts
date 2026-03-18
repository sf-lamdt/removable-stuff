/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface GetBatchReportRequestDTO {
  page?: number
  limit?: number
  periodFrom?: string
  periodTo?: string
  deptCode?: string
  insuranceStatus?: string
  workTypeId?: string
  completionStatus?: string
}

// ==================== DTOs ====================

export interface BatchReportItemDTO {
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
  insuranceCode: string
  laborCostRatio: number
}

export interface GetBatchReportResponseDTO {
  items: BatchReportItemDTO[]
  meta: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
}
