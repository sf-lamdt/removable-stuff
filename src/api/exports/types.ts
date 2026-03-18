/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface ExportLaborInsuranceBatchRequestDTO {
  projectIds: string[]
  reportFormat: string
}

export interface ExportProjectListRequestDTO {
  filters?: {
    keyword?: string
    status?: string
    deptCode?: string
    cmName?: string
    dateFrom?: string
    dateTo?: string
  }
}

export interface ExportAuditLogRequestDTO {
  format: string
  dateFrom: string
  dateTo: string
  includeDetail?: boolean
  filters?: {
    userId?: string
    actionType?: string
    entityType?: string
    result?: string
  }
}

// ==================== DTOs ====================

// All export APIs return binary Blob (file download) - no JSON response DTO
