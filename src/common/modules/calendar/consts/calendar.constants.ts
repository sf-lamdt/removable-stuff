/**
 * CALENDAR CONSTANTS (P-08-04)
 *
 * Constants for the shared calendar/schedule pattern.
 * Day names defined here as SINGLE SOURCE OF TRUTH.
 */

// ==================== Weekday Headers ====================

export const WEEKDAY_HEADERS = ['日', '月', '火', '水', '木', '金', '土'] as const

export type WeekdayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6

// ==================== Weekend Indices ====================

export const WEEKEND_INDICES = new Set([0, 6]) as ReadonlySet<number>

// ==================== Month Names ====================

export const MONTH_NAMES = [
  '1月',
  '2月',
  '3月',
  '4月',
  '5月',
  '6月',
  '7月',
  '8月',
  '9月',
  '10月',
  '11月',
  '12月'
] as const

// ==================== Count Badge Colors ====================

export const COUNT_BADGE_COLORS = {
  zero: { color: '#6B7280', backgroundColor: '#F3F4F6' },
  positive: { color: '#1D4ED8', backgroundColor: '#DBEAFE' }
} as const

// ==================== Visual Indicators ====================

export const CALENDAR_STYLES = {
  todayBorder: '2px solid #1D4ED8',
  inPeriodBg: '#FFFFFF',
  outOfPeriodBg: '#F3F4F6',
  weekendBg: '#F9FAFB',
  editingBorder: '2px solid #1D4ED8',
  focusedShadow: '0 0 0 2px rgba(29, 78, 216, 0.2)'
} as const

// ==================== Default Values ====================

export const CALENDAR_DEFAULTS = {
  initialYear: new Date().getFullYear(),
  initialMonth: new Date().getMonth() + 1,
  defaultTaskCount: 0,
  gridColumns: 7,
  emptyCellSymbol: '—'
} as const

// ==================== Labels ====================

export const CALENDAR_LABELS = {
  prevMonth: '前月',
  nextMonth: '次月',
  addTask: '作業追加',
  removeTask: '削除',
  personnelCount: '人数',
  dailyTotal: '日別合計',
  noTasks: '作業がありません。',
  outOfPeriod: '期間外',
  taskNamePlaceholder: '作業名称',
  enterCount: '人数を入力',
  yearMonthFormat: (year: number, month: number) => `${year}年${month}月`
} as const

// ==================== Validation ====================

export const CALENDAR_VALIDATION = {
  taskNameMaxLength: 100,
  taskCountMin: 0,
  taskCountMax: 9999
} as const
