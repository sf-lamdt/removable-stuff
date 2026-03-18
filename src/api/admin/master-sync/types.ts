/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface ConfirmSyncRequestDTO {
  uploadSessionId: string
}

export interface GetSyncHistoryRequestDTO {
  page?: number
  limit?: number
  dateFrom?: string
  dateTo?: string
  entityCode?: string
  status?: string
  syncType?: string
  format?: string
}

// ==================== DTOs ====================

export interface SyncEntityDTO {
  entityCode: string
  entityNameJp: string
  lastSyncAt: string | null
  lastSyncStatus: string | null
  activeRecordCount: number
  syncType: string | null
}

export interface SyncRecentHistoryDTO {
  syncId: string
  syncBatchId: string
  syncType: string
  entityName: string
  overallStatus: string
  recordsReceived: number
  triggeredByName: string
  startedAt: string
}

export interface GetSyncDashboardResponseDTO {
  entities: SyncEntityDTO[]
  recentHistory: SyncRecentHistoryDTO[]
}

export interface ValidationErrorDTO {
  row: number
  field: string
  value: string
  error: string
}

export interface UploadSyncResponseDTO {
  uploadSessionId: string
  entityCode: string
  fileName: string
  validation: {
    totalRows: number
    validRows: number
    errorRows: number
    duplicateRows: number
    schemaCheck: string
    referentialIntegrity: string
    errors: ValidationErrorDTO[]
  }
}

export interface ConfirmSyncResponseDTO {
  syncId: string
  syncBatchId: string
  entityCode: string
  recordsReceived: number
  recordsInserted: number
  recordsDeactivated: number
  recordsError: number
  overallStatus: string
  completedAt: string
  deptPathRegenerated: boolean
}

export interface SyncResultDTO {
  entityName: string
  entityStatus: string
  recordsReceived: number
  recordsInserted: number
  recordsDeactivated: number
  recordsError: number
  errorSummary: string | null
}

export interface SyncHistoryDetailDTO {
  syncId: string
  syncBatchId: string
  syncType: string
  triggeredByName: string
  startedAt: string
  completedAt: string
  overallStatus: string
  results: SyncResultDTO[]
}

export interface GetSyncHistoryResponseDTO {
  items: SyncHistoryDetailDTO[]
  meta: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
}
