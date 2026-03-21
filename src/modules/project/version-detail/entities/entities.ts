/**
 * UI-022: Version Detail View
 * Entity types (reuse from UI-018)
 */

export interface VersionDetail {
  // Basic Info
  projectCode: string
  projectName: string
  version: number
  customer: string
  location: string
  startDate: string
  endDate: string
  contractAmount: number
  salesPerson: string
  constructionManager: string
  status: 'DRAFT' | 'AWAITING_SUBMISSION' | 'APPROVED' | 'REJECTED' | 'COMPLETED'

  // RA Info
  raMode: 'FULL_RA' | 'CUSTOMER_FILE'
  raMeetingStatus: 'NOT_CONDUCTED' | 'CONDUCTED'

  // Schedule
  totalPersonnelDays: number
  scheduleDaysCount: number

  // RA Details (if FULL_RA)
  preconditionCount?: number
  workProcessCount?: number
  hazardRiskCount?: number

  // Metadata
  createdAt: Date
  createdBy: string
  updatedAt: Date
  updatedBy: string
  approvedAt?: Date
}

export interface VersionDetailState {
  versionDetail: VersionDetail | null
  isLoading: boolean
  errors: Record<string, string>
}
