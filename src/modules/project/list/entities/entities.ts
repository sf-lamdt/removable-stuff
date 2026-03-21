export interface ProjectItem {
  code: string
  name: string
  customer: string
  manager: string
  period: string
  status: string
  cpic?: string
  division?: string
  department?: string
  section?: string
  // Additional fields for overview dialog
  cm?: string // Construction Manager (same as manager in some contexts)
  salesPerson?: string // Sales person
  contractAmount?: string | number // Contract amount
  version?: string // Version number (e.g., "v1", "v2")
  taskCount?: number // Number of work tasks
  raMethod?: string // RA method (自社実施 or 客先RA帳票)
  hazardCount?: number // Number of hazards
  raMeetingStatus?: string // RA meeting status (実施済 or 未実施)
  // v6.2 - New fields
  factoryName?: string // 工場名
  vendorName?: string // 仕入先メーカー名
  supervisorPhone?: string // 作業責任者電話番号
  contactName?: string // 客先担当者名
  contactPhone?: string // 客先電話番号
  stepProgress?: {
    step1: boolean
    step2: boolean
    step3: boolean
    step4: boolean
    step5: boolean
  }
  versionHistory?: VersionHistoryItem[]
}

export interface ProjectListPagination {
  totalItems: number
  totalPages: number
  currentPage: number
  itemsPerPage: number
}

export interface ProjectListResponse {
  items: ProjectItem[]
  pagination: ProjectListPagination
}

export interface VersionHistoryItem {
  version: string // e.g., "v1", "v2", "v3"
  status: string // e.g., "承認済", "承認後"
  date: string // e.g., "2025/12/01"
  isCurrent?: boolean // Mark current version
}

export interface SearchFilters {
  projectCode: string
  projectName: string
  customer: string
  status: string | string[] // Support single or multi-select
  // Advanced date range filters (v6.0)
  workStartDateFrom: string // 工事開始日 from
  workStartDateTo: string // 工事開始日 to
  workPeriodFrom: string // 工事期間 from (start date)
  workPeriodTo: string // 工事期間 to (end date)
  submittedDateStart: string // 申請日 from
  submittedDateEnd: string // 申請日 to
  manager: string | undefined // 工事責任者 (CM)
  cpic: string | undefined // 工事担当者 (CPIC)
  // Organization hierarchy (v6.0)
  division: string // 本部
  department: string // 部
  section: string // 課（室）
}

export interface TableHeader {
  title: string
  key: string
  sortable?: boolean
}

export type ProjectStatus = '一時保存' | '申請中' | '承認済' | '却下'
export type StatusColor = 'success' | 'info' | 'error' | 'warning' | 'orange' | 'default'
