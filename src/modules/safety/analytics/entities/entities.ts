/**
 * UI-047: Safety Analytics
 * Entity types
 */

export interface Division {
  code: string
  name: string
}

export interface Department {
  code: string
  name: string
  divisionCode: string
}

export interface RAMeetingChartData {
  departmentName: string
  total: number
  conducted: number
  notConductedBeforeStart: number
  notConductedAfterStart: number
}

export interface CompletionChartData {
  departmentName: string
  total: number
  completed: number
  onSchedule: number
  overdue: number
  overdue3Months: number
}

export interface OverdueProjectItem {
  code: string
  name: string
  manager: string
  department: string
  plannedCompletionDate: string
  daysOverdue: number
  category: 'overdue' | 'overdue3Months'
}

export interface SafetyAnalyticsData {
  raMeetingChart: RAMeetingChartData[]
  completionChart: CompletionChartData[]
  overdueProjects: OverdueProjectItem[]
}

export interface DepartmentFilter {
  division: string | null
  department: string | null
}
