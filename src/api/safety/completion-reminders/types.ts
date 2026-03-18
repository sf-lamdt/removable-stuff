/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface GetRemindersRequestDTO {
  page?: number
  limit?: number
  endDateBefore?: string
  deptName?: string
}

export interface SendRemindersRequestDTO {
  projectIds: string[]
  customMessage?: string
}

// ==================== DTOs ====================

export interface ReminderItemDTO {
  projectId: string
  projectCode: string
  projectName: string
  cmName: string
  projectEndDate: string
  daysOverdue: number
  cpicDeptName: string
  status: string
}

export interface GetRemindersResponseDTO {
  items: ReminderItemDTO[]
  meta: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
}

export interface SendRemindersResponseDTO {
  sentCount: number
  projectIds: string[]
}
