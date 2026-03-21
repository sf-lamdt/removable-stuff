/**
 * UI-018: Project Detail View
 * Entity types
 */

export type ProjectStatus =
  | 'DRAFT' // 一時保存
  | 'AWAITING_SUBMISSION' // 申請待ち中
  | 'SUBMITTED' // 申請中
  | 'APPROVED' // 承認済
  | 'REJECTED' // 却下
  | 'DELETE_WAITING' // 削除申請中
  | 'COMPLETED' // 完了
  | 'DELETED' // 削除済

export interface ProjectDetail {
  // Basic Info
  projectCode: string
  projectName: string
  customer: string
  location: string
  startDate: string
  endDate: string
  contractAmount: number
  salesPerson: string
  constructionManager: string
  status: ProjectStatus
  version: number

  // RA Info
  raMode: 'FULL_RA' | 'CUSTOMER_FILE'
  raMeetingStatus: 'NOT_CONDUCTED' | 'CONDUCTED'
  insuranceStatus?: 'NOT_APPLIED' | 'APPLIED' | 'SUBMITTED' | 'EXCLUDED'

  // Schedule Summary
  totalWorkDays?: number // 総作業日数
  totalPersonnelDays: number // 総人日数
  scheduleDaysCount: number
  peakPersonnel?: number // ピーク人員

  // RA Details (FULL_RA mode)
  preconditionCount?: number
  workProcessCount?: number
  hazardCount?: number // Changed from hazardRiskCount
  mitigationCount?: number // NEW: 低減対策

  // CUSTOMER_FILE Upload Info
  uploadedFileName?: string
  uploadedFileSize?: number
  uploadedAt?: Date

  // Metadata
  createdAt: Date
  createdBy: string
  updatedAt: Date
  updatedBy: string
  submittedAt?: Date
  approvedAt?: Date
  completedAt?: Date
}

export interface ApprovalHistoryItem {
  level: number
  position: string
  approverName: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  approvedAt?: Date
  comment?: string
}

export interface AttachmentFile {
  id: string
  fileName: string
  fileSize: number
  uploadedAt: Date
  uploadedBy: string
  url: string
}

export interface ProjectDetailState {
  projectDetail: ProjectDetail | null
  approvalHistory: ApprovalHistoryItem[]
  attachments: AttachmentFile[]
  isLoading: boolean
  errors: Record<string, string>
}
