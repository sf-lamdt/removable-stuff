/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface DateOverrideInputDTO {
  workDate: string
  dailyPersonnelCount: number
}

export interface TaskInputDTO {
  taskSequence: number
  taskName: string
  startDate: string
  endDate: string
  workdateCount: number
  personnelCount: number
  dateOverrides?: DateOverrideInputDTO[]
}

export interface SaveScheduleRequestDTO {
  saveMode: string
  tasks: TaskInputDTO[]
}

// ==================== DTOs ====================

export interface DateOverrideDTO {
  workDate: string
  dailyPersonnelCount: number
}

export interface ScheduleTaskDTO {
  scheduleDetailId: string
  taskName: string
  startDate: string
  endDate: string
  workdateCount: number
  personnelCount: number
  taskSequence: number
  dateOverrides: DateOverrideDTO[]
}

export interface DailyTotalDTO {
  date: string
  totalPersonnel: number
}

export interface GetScheduleResponseDTO {
  projectId: string
  projectCode: string
  projectStatus: string
  versionId: string
  versionNumber: number
  isEditable: boolean
  scheduleId: string | null
  projectStartDate: string
  projectEndDate: string
  tasks: ScheduleTaskDTO[]
  dailyTotals: DailyTotalDTO[]
}

export interface SaveScheduleResponseDTO {
  scheduleId: string
  projectId: string
  versionId: string
  taskCount: number
  savedAt: string
}
