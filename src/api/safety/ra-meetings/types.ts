/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface GetRaMeetingsRequestDTO {
  tab: string
  page?: number
  limit?: number
  projectCode?: string
  deptName?: string
  dateFrom?: string
  dateTo?: string
  cmName?: string
}

export interface BatchUpdateMeetingsRequestDTO {
  meetingIds: string[]
  newStatus: string
}

// ==================== DTOs ====================

export interface RaMeetingItemDTO {
  meetingId: string
  projectId: string
  projectCode: string
  projectName: string
  cmName: string
  cpicDeptName: string
  projectStartDate: string
  meetingStatus: string
  status: string
  updatedAt: string
}

export interface GetRaMeetingsResponseDTO {
  items: RaMeetingItemDTO[]
  meta: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
}

export interface BatchUpdateMeetingsResponseDTO {
  updatedCount: number
  meetingIds: string[]
}
