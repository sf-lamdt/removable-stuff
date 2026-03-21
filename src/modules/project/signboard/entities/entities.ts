// Legacy types (kept for backward compatibility if needed)
export type TemplateStatus = 'ACTIVE' | 'INACTIVE'

export type SignboardTemplate = {
  id: string
  name: string
  client: string
  format: string
  date: string
  status: TemplateStatus
  createdBy?: string
  fileName?: string
}

// v6.1: New structure for Koji Kanban Template Management

/**
 * D.20: Koji Kanban File (v3.2: renamed from D.22)
 * Single active file with upload history
 */
export interface KojiKanbanFile {
  id: string
  filename: string
  file_path: string
  sheet_list: string[] // List of sheet names in the Excel file
  uploaded_by: string
  uploaded_at: string // ISO date string
  is_active: boolean
}

/**
 * D.21: Report Sheet Config (v3.2: renamed from D.23)
 * Configurable sheet mappings for each report type
 */
export type ReportType =
  | 'EMERGENCY_CONTACT' // 緊急連絡表設定
  | 'WORKER_LIST' // 作業者名簿・資格一覧表
  | 'WORK_INSTRUCTION' // 作業指示書・KYM実施記録
  | 'COMPANY_FORM' // 各社指定帳票

export interface ReportSheetConfig {
  id: string
  report_type: ReportType
  option_name: string // Client-specific identifier (e.g., "TOYOTA", "DENSO", "一般")
  sheets: string[] // Array of sheet names (1:N relationship)
  is_active: boolean
  display_order: number
}

/**
 * Upload History
 * Historical record of file uploads
 */
export interface UploadHistory {
  id: string
  filename: string
  uploaded_by: string
  uploaded_at: string // ISO date string
  file_path: string
  sheet_count: number
}
