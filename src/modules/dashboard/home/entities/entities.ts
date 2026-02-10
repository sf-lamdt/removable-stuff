export interface DashboardData {
  serverTime: string
}

export interface DashboardSummary {
  totalUsers: number
  activeSessions: number
}

export interface ProjectItem {
  code: string
  name: string
  customer: string
  period: string
  status: string
  raMeeting?: string
  raMeetingStatus?: string
}

export interface SummaryCard {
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
    | 'grey-darken-1'
    | 'grey-darken-2'
  to?: RouteTarget
}

export type RouteTarget = {
  name: string
  params?: Record<string, any>
  query?: Record<string, any>
}

export interface DashboardTableHeader {
  title: string
  key: string
}

export interface CMProjectItem extends ProjectItem {
  raStatus: string
}

export interface ApproverProjectItem {
  code: string
  name: string
  applicant: string
  applicationDate: string
  priority: string
  status: string
  raMeeting?: string
  raMeetingStatus?: string
}

export interface SafetyProjectItem {
  code: string
  name: string
  manager: string
  raMeeting: string
  completionDate: string
  isOverdue?: boolean
  status: string
}

export interface AffairsProjectItem {
  code: string
  name: string
  contractAmount: string
  period: string
  insuranceStatus: string
  status: string
  raMeeting?: string
  raMeetingStatus?: string
}

export interface SystemActivitiesItem {
  time: string
  user: string
  action: string
  status: boolean
}
