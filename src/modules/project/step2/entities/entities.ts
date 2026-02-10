/**
 * UI-013: Step 2 - Work Schedule
 * Entity types
 */

export interface WorkScheduleDay {
  date: string // YYYY-MM-DD format
  personnelCount: number
  dayOfWeek: string // 日, 月, 火, etc.
  isWeekend: boolean
  isHoliday: boolean
  isOutOfRange: boolean // Outside project period
}

export interface WorkScheduleData {
  projectCode: string
  projectPeriod: {
    startDate: string
    endDate: string
  }
  // NEW: Personnel selection
  salesGroup: string
  salesPerson: string // PIC
  constructionManager: string // CM
  schedule: Map<string, number> // date -> personnelCount
  totalDays: number
  totalPersonnel: number
}

// NEW: Work schedule table row
export interface WorkScheduleRow {
  date: string // YYYY-MM-DD
  dayOfWeek: string // 月, 火, 水, etc.
  workProcess: string // 作業工程
  personnelCount: number // 人員数
  notes: string // 備考
}

export interface WorkScheduleState {
  scheduleData: WorkScheduleData
  selectedDate: string | null
  showPersonnelDialog: boolean
  currentMonth: Date
  isLoading: boolean
  isSaving: boolean
  errors: Record<string, string>
  isDirty: boolean
}

export interface CalendarMonth {
  year: number
  month: number // 0-11
  weeks: CalendarWeek[]
}

export interface CalendarWeek {
  days: CalendarDay[]
}

export interface CalendarDay {
  date: Date
  dateString: string // YYYY-MM-DD
  day: number
  dayOfWeek: number // 0=Sunday, 6=Saturday
  dayOfWeekName: string // 日, 月, 火, etc.
  isCurrentMonth: boolean
  isToday: boolean
  isWeekend: boolean
  isSelected: boolean
  isInProjectPeriod: boolean
  personnelCount: number
}

export type DayOfWeek = '日' | '月' | '火' | '水' | '木' | '金' | '土'

// Work model for Work List + Gantt Chart
export interface Work {
  id: string
  name: string
  code?: string
  assignee?: string
  status?: 'PLANNED' | 'IN_PROGRESS' | 'DONE'
  startDate: string // ISO date
  endDate: string // ISO date
  totalQuantity?: number
  color?: string // Color for gantt chart (hex color)
}

// Work Day Configuration
export interface WorkDayConfig {
  workId: string
  date: string // ISO date (YYYY-MM-DD)
  quantity: number
  note?: string
}

// UI State for Work List + Gantt
export interface WorkGanttUIState {
  expandedWorkIds: string[] // Can expand multiple works
  selectedDatesByWork: Record<string, string[]> // workId -> [date]
  editingWorkId: string | null
}
