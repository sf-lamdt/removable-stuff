/**
 * UI-013: Step 2 - Work Schedule
 * Constants and configurations
 */

import type { DayOfWeek, WorkScheduleRow } from '../entities/entities'
import type { StepIndicator } from '../../step1/entities/entities'

// Import sales data from Step 1
import {
  SALES_GROUP_OPTIONS,
  SALES_PERSON_BY_GROUP,
  SALES_PERSON_OPTIONS,
  CONSTRUCTION_MANAGER_OPTIONS
} from '../../step1/consts/step1.constants'

// Re-export for Step 2
export {
  SALES_GROUP_OPTIONS,
  SALES_PERSON_BY_GROUP,
  SALES_PERSON_OPTIONS,
  CONSTRUCTION_MANAGER_OPTIONS
}

// Day of week names (Japanese)
export const DAY_OF_WEEK_NAMES: DayOfWeek[] = ['日', '月', '火', '水', '木', '金', '土']

// Weekend indices
export const WEEKEND_INDICES = [0, 6] // Sunday, Saturday

// Step indicators for Step 2
export const STEP2_INDICATORS: StepIndicator[] = [
  {
    step: 1,
    label: '工事基本',
    isActive: false,
    isCompleted: true,
    isAccessible: true
  },
  {
    step: 2,
    label: '作業日程',
    isActive: true,
    isCompleted: false,
    isAccessible: true
  },
  {
    step: 3,
    label: 'RA方式',
    isActive: false,
    isCompleted: false,
    isAccessible: false
  },
  {
    step: 4,
    label: 'RA前提条件',
    isActive: false,
    isCompleted: false,
    isAccessible: false
  },
  {
    step: 5,
    label: '危険源分析',
    isActive: false,
    isCompleted: false,
    isAccessible: false
  }
]

// Calendar display constants
export const CALENDAR_WEEKS = 6 // Max weeks to display in calendar
export const DAYS_PER_WEEK = 7

// Default personnel count
export const DEFAULT_PERSONNEL_COUNT = 0
export const MAX_PERSONNEL_COUNT = 999

// Quick input options for personnel count
export const QUICK_PERSONNEL_OPTIONS = [0, 3, 5, 10, 15, 20, 30]

// Bulk input options
export const BULK_INPUT_RANGES = {
  WEEKDAYS: 'weekdays', // Mon-Fri
  WEEKENDS: 'weekends', // Sat-Sun
  ALL_DAYS: 'all_days',
  CUSTOM_RANGE: 'custom_range'
}

// Calendar colors
export const CALENDAR_COLORS = {
  TODAY: '#2196F3',
  WEEKEND: '#FFE0E0',
  SELECTED: '#FFF9C4',
  IN_RANGE: '#E3F2FD',
  OUT_OF_RANGE: '#F5F5F5',
  HAS_PERSONNEL: '#C8E6C9'
}

// Validation
export const VALIDATION_MESSAGES = {
  NO_PROJECT_PERIOD: '工事期間が設定されていません',
  INVALID_DATE_RANGE: '工事期間が無効です',
  NO_SCHEDULE_DATA: '作業日程が設定されていません'
}

/**
 * Helper: Generate date string (YYYY-MM-DD)
 */
export const formatDateString = (date: Date): string => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Helper: Parse date string to Date object
 */
export const parseDateString = (dateString: string): Date => {
  return new Date(dateString)
}

/**
 * Helper: Get day of week name
 */
export const getDayOfWeekName = (date: Date): DayOfWeek => {
  return DAY_OF_WEEK_NAMES[date.getDay()]!
}

/**
 * Helper: Check if date is weekend
 */
export const isWeekend = (date: Date): boolean => {
  return WEEKEND_INDICES.includes(date.getDay())
}

/**
 * Helper: Check if date is in range
 */
export const isDateInRange = (date: Date, startDate: Date, endDate: Date): boolean => {
  return date >= startDate && date <= endDate
}

/**
 * Helper: Get month calendar data
 */
export const getMonthCalendar = (year: number, month: number) => {
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const startDayOfWeek = firstDay.getDay()
  const daysInMonth = lastDay.getDate()

  return {
    firstDay,
    lastDay,
    startDayOfWeek,
    daysInMonth
  }
}

// Mock work schedule table data
export const MOCK_WORK_SCHEDULE: WorkScheduleRow[] = [
  {
    date: '2025-12-01',
    dayOfWeek: '月',
    workProcess: '準備作業',
    personnelCount: 3,
    notes: ''
  },
  {
    date: '2025-12-02',
    dayOfWeek: '火',
    workProcess: '配線工事',
    personnelCount: 5,
    notes: ''
  },
  {
    date: '2025-12-03',
    dayOfWeek: '水',
    workProcess: '配線工事',
    personnelCount: 5,
    notes: '午後から雨の予報'
  },
  {
    date: '2025-12-04',
    dayOfWeek: '木',
    workProcess: '検査作業',
    personnelCount: 2,
    notes: ''
  },
  {
    date: '2025-12-05',
    dayOfWeek: '金',
    workProcess: '完了確認',
    personnelCount: 3,
    notes: ''
  }
]
