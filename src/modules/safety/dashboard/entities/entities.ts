/**
 * UI-040: Safety Dashboard
 * Entity types
 */

export interface RAMeetingStatus {
  notConducted: number
}

export interface ProjectStatusSummary {
  text: string
  count: number
  color:
    | 'yellow'
    | 'green'
    | 'white'
    | 'red'
    | 'orange'
    | 'blue'
    | 'warning'
    | 'info'
    | 'success'
    | 'grey'
  status?: string
}

export type RiskFlag =
  | 'caught_in_entanglement'
  | 'vehicle'
  | 'electric_shock'
  | 'heavy_objects'
  | 'falls'
  | 'hot_work'
  | 'environment'
  | 'ten_or_more_workers'

export interface SafetyProjectItem {
  code: string
  name: string
  manager: string
  raMeeting: string
  startDate: string
  status: string
  riskFlags: RiskFlag[]
  endDate?: string
}

export interface SafetyDashboardData {
  raMeetingStatus: RAMeetingStatus
  projectStatusSummary: ProjectStatusSummary[]
  projects: SafetyProjectItem[]
}
