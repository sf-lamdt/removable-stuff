/**
 * CALENDAR MOCK DATA (P-08-04)
 *
 * Mock data for calendar/schedule pattern development.
 */

import type { CalendarTask, CalendarDateEntry } from '../entities/entities'

// ==================== Mock Tasks ====================

export const MOCK_CALENDAR_TASKS: CalendarTask[] = [
  {
    id: 'task-001',
    name: '基礎工事',
    defaultCount: 3,
    dateOverrides: {
      '2025-12-02': 5,
      '2025-12-03': 5,
      '2025-12-10': 2
    },
    startDate: '2025-12-01',
    endDate: '2025-12-15'
  },
  {
    id: 'task-002',
    name: '外壁工事',
    defaultCount: 4,
    dateOverrides: {
      '2025-12-08': 6,
      '2025-12-09': 6
    },
    startDate: '2025-12-08',
    endDate: '2025-12-20'
  }
]

// ==================== Mock Date Entries ====================

export const MOCK_CALENDAR_ENTRIES: CalendarDateEntry[] = [
  { date: '2025-12-01', count: 3 },
  { date: '2025-12-02', count: 5 },
  { date: '2025-12-03', count: 5 },
  { date: '2025-12-04', count: 3 },
  { date: '2025-12-05', count: 3 },
  { date: '2025-12-08', count: 7 },
  { date: '2025-12-09', count: 7 },
  { date: '2025-12-10', count: 6 },
  { date: '2025-12-11', count: 4 },
  { date: '2025-12-12', count: 4 }
]

// ==================== Mock Daily Totals ====================

export const MOCK_DAILY_TOTALS: Record<string, number> = {
  '2025-12-01': 3,
  '2025-12-02': 5,
  '2025-12-03': 5,
  '2025-12-04': 3,
  '2025-12-05': 3,
  '2025-12-06': 0,
  '2025-12-07': 0,
  '2025-12-08': 7,
  '2025-12-09': 7,
  '2025-12-10': 6,
  '2025-12-11': 4,
  '2025-12-12': 4
}

// ==================== Mock Project Period ====================

export const MOCK_PROJECT_PERIOD = {
  startDate: '2025-12-01',
  endDate: '2025-12-25'
}

// ==================== Mock Month Grid (December 2025) ====================

export const MOCK_DECEMBER_2025_DATES = [
  // Week 1: Nov 30 - Dec 6
  { date: '2025-11-30', day: 30, dayOfWeek: 0, inPeriod: false },
  { date: '2025-12-01', day: 1, dayOfWeek: 1, inPeriod: true },
  { date: '2025-12-02', day: 2, dayOfWeek: 2, inPeriod: true },
  { date: '2025-12-03', day: 3, dayOfWeek: 3, inPeriod: true },
  { date: '2025-12-04', day: 4, dayOfWeek: 4, inPeriod: true },
  { date: '2025-12-05', day: 5, dayOfWeek: 5, inPeriod: true },
  { date: '2025-12-06', day: 6, dayOfWeek: 6, inPeriod: true },
  // Week 2: Dec 7-13
  { date: '2025-12-07', day: 7, dayOfWeek: 0, inPeriod: true },
  { date: '2025-12-08', day: 8, dayOfWeek: 1, inPeriod: true },
  { date: '2025-12-09', day: 9, dayOfWeek: 2, inPeriod: true },
  { date: '2025-12-10', day: 10, dayOfWeek: 3, inPeriod: true },
  { date: '2025-12-11', day: 11, dayOfWeek: 4, inPeriod: true },
  { date: '2025-12-12', day: 12, dayOfWeek: 5, inPeriod: true },
  { date: '2025-12-13', day: 13, dayOfWeek: 6, inPeriod: true },
  // Week 3: Dec 14-20
  { date: '2025-12-14', day: 14, dayOfWeek: 0, inPeriod: true },
  { date: '2025-12-15', day: 15, dayOfWeek: 1, inPeriod: true },
  { date: '2025-12-16', day: 16, dayOfWeek: 2, inPeriod: true },
  { date: '2025-12-17', day: 17, dayOfWeek: 3, inPeriod: true },
  { date: '2025-12-18', day: 18, dayOfWeek: 4, inPeriod: true },
  { date: '2025-12-19', day: 19, dayOfWeek: 5, inPeriod: true },
  { date: '2025-12-20', day: 20, dayOfWeek: 6, inPeriod: true },
  // Week 4: Dec 21-27
  { date: '2025-12-21', day: 21, dayOfWeek: 0, inPeriod: true },
  { date: '2025-12-22', day: 22, dayOfWeek: 1, inPeriod: true },
  { date: '2025-12-23', day: 23, dayOfWeek: 2, inPeriod: true },
  { date: '2025-12-24', day: 24, dayOfWeek: 3, inPeriod: true },
  { date: '2025-12-25', day: 25, dayOfWeek: 4, inPeriod: true },
  { date: '2025-12-26', day: 26, dayOfWeek: 5, inPeriod: false },
  { date: '2025-12-27', day: 27, dayOfWeek: 6, inPeriod: false },
  // Week 5: Dec 28-31
  { date: '2025-12-28', day: 28, dayOfWeek: 0, inPeriod: false },
  { date: '2025-12-29', day: 29, dayOfWeek: 1, inPeriod: false },
  { date: '2025-12-30', day: 30, dayOfWeek: 2, inPeriod: false },
  { date: '2025-12-31', day: 31, dayOfWeek: 3, inPeriod: false }
]
