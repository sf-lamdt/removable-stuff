/**
 * CALENDAR ENTITIES (P-08-04)
 *
 * Domain types for the shared calendar/schedule pattern.
 * Used in SC-03-03 (Gantt schedule), SC-05-05 (Personnel by Date), date picker fields.
 */

// ==================== Calendar Mode ====================

/** Calendar display/entry mode */
export type CalendarMode = 'gantt' | 'datepicker'

// ==================== Date Cell ====================

/** Single date entry with personnel count */
export interface CalendarDateEntry {
  /** Date in YYYY-MM-DD format */
  date: string
  /** Personnel count for this date */
  count: number
}

/** Date cell state in the calendar grid */
export interface CalendarDateCell {
  /** Date in YYYY-MM-DD format */
  date: string
  /** Day of month (1-31) */
  day: number
  /** Day of week index (0=Sun, 1=Mon, ..., 6=Sat) */
  dayOfWeek: number
  /** Whether this date is within the project period */
  inPeriod: boolean
  /** Weekend indicator */
  isWeekend: boolean
  /** Whether this is today */
  isToday: boolean
  /** Personnel count (0 if no entry) */
  count: number
  /** Whether this cell is currently being edited */
  editing: boolean
}

// ==================== Task (Gantt Mode) ====================

/** Work schedule task row */
export interface CalendarTask {
  /** Unique task ID */
  id: string
  /** Task name (作業名称) */
  name: string
  /** Default personnel count per day */
  defaultCount: number
  /** Per-date overrides (sparse storage: only dates with non-default count) */
  dateOverrides: Record<string, number>
  /** Derived: start date from first selected date */
  startDate?: string
  /** Derived: end date from last selected date */
  endDate?: string
}

// ==================== Calendar State ====================

/** Monthly calendar grid state */
export interface CalendarMonthState {
  /** Currently displayed year */
  year: number
  /** Currently displayed month (1-12) */
  month: number
  /** Project period start date (YYYY-MM-DD) */
  projectStartDate?: string
  /** Project period end date (YYYY-MM-DD) */
  projectEndDate?: string
  /** Tasks in gantt mode */
  tasks: CalendarTask[]
  /** Daily totals per date (key: YYYY-MM-DD) */
  dailyTotals: Record<string, number>
  /** Which cell is currently editing (YYYY-MM-DD | null) */
  editingDate: string | null
  /** Currently editing task id */
  editingTaskId?: string
  /** Which cell is focused (YYYY-MM-DD | null) */
  focusedDate: string | null
}

// ==================== Configuration ====================

/** Calendar display configuration */
export interface CalendarConfig {
  /** Calendar mode */
  mode: CalendarMode
  /** Initial year to display */
  initialYear?: number
  /** Initial month to display (1-12) */
  initialMonth?: number
  /** Project start date for period bounds (YYYY-MM-DD) */
  projectStartDate?: string
  /** Project end date for period bounds (YYYY-MM-DD) */
  projectEndDate?: string
  /** Whether to show daily totals row (gantt mode only) */
  showDailyTotals?: boolean
  /** Whether the calendar is read-only (SC-05-05) */
  readOnly?: boolean
  /** Initial selected date (datepicker mode) */
  selectedDate?: string
}

// ==================== Events ====================

/** Event emitted when a date cell is clicked */
export interface CalendarDateClickEvent {
  date: string
  taskId?: string
}

/** Event emitted when personnel count is saved for a date */
export interface CalendarCountSaveEvent {
  date: string
  taskId: string
  count: number
}

/** Event emitted when a task is added */
export interface CalendarTaskAddEvent {
  name: string
  defaultCount: number
}

/** Event emitted when a task is removed */
export interface CalendarTaskRemoveEvent {
  taskId: string
}

/** Event emitted when a task's default count changes */
export interface CalendarTaskUpdateEvent {
  taskId: string
  name?: string
  defaultCount?: number
}
