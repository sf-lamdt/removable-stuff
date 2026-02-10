/**
 * UI-041: RA Meeting Management
 * Entity types
 */

export interface RAMeetingProject {
  code: string
  name: string
  customer: string // v6.2: 客先 (was branchOffice)
  branchOffice?: string // v6.2: Optional, kept for backward compatibility
  constructionManager: string
  department: string
  submittedDate?: string // v6.2: 申請日
  meetingDate: string | null // ミーティング日
  status: 'NOT_CONDUCTED' | 'CONDUCTED' // ミーティング状況
}

export interface RAMeetingFilters {
  projectCode: string // v5.7: 工事コード (partial match)
  department: string
  startDate: string // v6.2: Date range FROM
  endDate: string // v6.2: Date range TO
  constructionManager: string
  // v6.2: branchOffice filter removed
}

export interface RAMeetingState {
  activeTab: 'NOT_CONDUCTED' | 'CONDUCTED'
  projects: RAMeetingProject[]
  selectedProjects: string[]
  filters: RAMeetingFilters
  isLoading: boolean
  errors: Record<string, string>
}
