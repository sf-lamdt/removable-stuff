/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface GetAuditLogsRequestDTO {
  page?: number
  limit?: number
  keyword?: string
  dateFrom?: string
  dateTo?: string
  userId?: string
  actionType?: string
  entityType?: string
  result?: string
}

// ==================== DTOs ====================

export interface AuditLogItemDTO {
  logId: string
  logTimestamp: string
  userId: string | null
  userName: string
  actionType: string
  entityType: string
  entityId: string | null
  entityDisplayName: string | null
  actionDetail: string
  ipAddress: string
  sessionId: string | null
  userAgent: string
  result: string
}

export interface GetAuditLogsResponseDTO {
  items: AuditLogItemDTO[]
  meta: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
}
