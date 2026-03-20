// ─── Nested DTOs ────────────────────────────────────────

export interface DateOverride {
  work_date: string
  daily_personnel_count: number
}

export interface ScheduleTask {
  schedule_detail_id: string
  task_name: string
  start_date: string
  end_date: string
  workdate_count: number
  personnel_count: number
  task_sequence: number
  date_overrides: DateOverride[]
}

export interface DailyTotal {
  date: string
  total_personnel: number
}

// ─── Request / Response DTOs ────────────────────────────

export interface GetScheduleRequestDTO {
  id: string
  v: number
}

export interface GetScheduleResponseDTO {
  project_id: string
  project_code: string
  project_status: string
  version_id: string
  version_number: number
  is_editable: boolean
  schedule_id: string | null
  project_start_date: string | null
  project_end_date: string | null
  tasks: ScheduleTask[]
  daily_totals: DailyTotal[]
}

export interface SaveScheduleTaskDTO {
  task_sequence: number
  task_name: string
  start_date: string
  end_date: string
  workdate_count: number
  personnel_count?: number
  date_overrides?: DateOverride[]
}

export interface SaveScheduleRequestDTO {
  save_mode: 'DRAFT' | 'SUBMIT'
  tasks: SaveScheduleTaskDTO[]
}

export interface SaveScheduleResponseDTO {
  schedule_id: string
  project_id: string
  version_id: string
  task_count: number
  saved_at: string
}
