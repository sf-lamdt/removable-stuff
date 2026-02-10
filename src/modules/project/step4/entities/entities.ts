/**
 * UI-015: Step 4 - RA Precondition Table (リスクアセスメント(2) - 前提条件表)
 * Entity types - Updated to match FR7 specification
 */

// Section identifiers for the 6-section form
export type PreconditionSection =
  | 'WORK_CONTENT' // ①作業内容
  | 'MATERIALS' // ②取扱う物(材料)
  | 'EQUIPMENT_TOOLS' // ③使用する機材、器具類
  | 'HUMAN_CONDITIONS' // ④人的条件
  | 'LOCATION_SPACE' // ⑤場所・スペース的制約条件
  | 'CLIENT_HAZARD_INFO' // ⑥発注者危険情報

// Fixed row structure with examples
export interface PreconditionRow {
  id: string
  section: PreconditionSection
  subcategory?: string // e.g., 'preparation', 'main', 'cleanup' for section ①
  rowIndex: number // Index within the section/subcategory (0-based)
  notes: string // 注意事項等
  example: string // 記入例 (read-only reference)
  required: boolean // Whether this row is required
  createdAt?: Date
  updatedAt?: Date
}

// Project header information (auto-filled from previous steps)
export interface ProjectHeader {
  managementNumber: string // 管理番号 (Project code)
  projectName: string // 工事名称
  workLocation: string // 工事場所
  workLocationPillar: string // 柱位置
  projectPeriod: string // 工期
  creationDate: string // 作成日
  vendorName: string // 仕入先名 (明治電機工業株式会社)
  constructor: string // 施工業者
  safetyManager: string // 安全管理者
  workSupervisor: string // 作業責任者
  constructionManager: string // 工事責任者
}

// Main precondition data structure
export interface PreconditionData {
  projectCode: string
  raMode: string // From Step 3
  header: ProjectHeader
  rows: PreconditionRow[]
}

// Section configuration
export interface SectionConfig {
  id: PreconditionSection
  title: string // e.g., '①作業内容'
  subcategories?: SubcategoryConfig[] // For sections with subcategories
  example: string // 記入例
  required: boolean
}

export interface SubcategoryConfig {
  key: string // e.g., 'preparation', 'main', 'cleanup'
  label: string // e.g., 'a.準備作業'
  required: boolean
}

export interface Step4State {
  preconditionData: PreconditionData
  isLoading: boolean
  isSaving: boolean
  isImporting: boolean
  showImportDialog: boolean
  importPreviewData: PreconditionRow[]
  errors: Record<string, string>
  isDirty: boolean
  activeSectionForAddRow: PreconditionSection | null // Track which section to add row to
}

export interface ExcelImportResult {
  success: boolean
  data: PreconditionRow[]
  errors: string[]
  warnings: string[]
}
