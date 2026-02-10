/**
 * UI-044: Safety Reports
 * Entity types
 */

export type ReportType =
  | 'DAILY_WORKER_LIST'
  | 'RA_DETAIL_EXTRACTION'
  | 'RA_MEETING_STATUS'
  | 'PROJECT_LIST' // v5.7

export interface SafetyReportFilters {
  reportType: ReportType
  department: string
  status: string
  startDate: string
  endDate: string
  branchOffice: string // v5.6: 担当事業所
}

export interface SafetyReportData {
  totalProjects: number
  raMeetingCompleted: number
  raMeetingPending: number
  overdueProjects: number
  hazardsIdentified: number
  safetyMeasuresImplemented: number
}

export interface SafetyReportState {
  filters: SafetyReportFilters
  reportData: SafetyReportData | null
  isGenerating: boolean
  isExporting: boolean
  errors: Record<string, string>
}
