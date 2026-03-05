/**
 * UI-017: Submit Confirmation
 * Entity types
 */

export type RAMeetingStatus = 'NOT_CONDUCTED' | 'CONDUCTED' // 未実施 | 実施済み

export type ApprovalStatus = 'PENDING' | 'APPROVED' | 'REJECTED'

export interface ApprovalStep {
  level: number // 1, 2, 3...
  position: string // 役職
  approverName: string
  approverId: string
  status: ApprovalStatus
  approvedAt?: Date
  comment?: string
}

export interface ProjectSummary {
  // Step 1 - Basic Project Info (from ProjectBasicInfo)
  projectCode: string
  companyName?: string // 会社名（明治電機）
  creator?: string // 起票者
  salesGroup?: string // セールス
  constructionPersonInCharge?: string // 工事担当者 (CPIC)
  cpicPhone?: string // 工事担当者TEL
  constructionManager: string // 工事責任者 (CM)
  cmPhone?: string // 工事責任者TEL
  customerOrderNo?: string // 客先注文番号
  projectName: string // 工事名称
  startDate?: string // 工事期間（開始）
  endDate?: string // 工事期間（終了）
  projectPeriod: string // Formatted period string

  // Step 1 - Client Information
  clientCode?: string // 会社コード
  clientName?: string // 会社名
  customer: string // Legacy - use clientName
  clientDepartment?: string // 作業管理部署名
  contactName?: string // 担当者名
  contactPhone?: string // TEL

  // Step 1 - Contract Type
  contractType?: 'prime' | 'sub' | '' // 請負区分
  orderingCompany?: string // 注文会社

  // Step 1 - Contract Amount
  contractAmount: number // 工事請負金額

  // Step 1 - Work Location
  factoryName?: string // 工場名
  address?: string // 住所
  location: string // Legacy - use factoryName/address
  buildingName?: string // 建屋名
  workLocationPillar: string // 作業場所(柱位置)
  siteManagementDept?: string // 現場管理部署名
  siteManagerName?: string // 管理部署担当者名
  siteManagerPhone?: string // 管理部署担当者TEL

  // Step 1 - Construction Company
  internalReferenceNo?: string // 当社件名親伝番
  constructionCompanyCode?: string // 会社名（コード）
  constructionCompanyName?: string // 会社名
  vendorName: string // Legacy - use constructionCompanyName
  constructionContactPerson?: string // 担当者
  constructionContactPhone?: string // TEL
  workSupervisor: string // 作業責任者(安全衛生責任者)
  supervisorMobilePhone?: string // 携帯電話番号
  constructor: string // Legacy - use workSupervisor
  safetyManager?: string // Legacy field

  // Step 1 - Labor Insurance
  laborInsuranceNo?: string // 労災保険No.
  workContentType?: string // 労災作業内容

  // Step 1 - 帳票設定 (Form Settings)
  emergencyContactForm?: string // 緊急連絡表設定
  workerListType?: string // 作業者名簿・資格一覧表
  workInstructionsType?: string // 作業指示書・KYM実施記録
  companySpecifiedForm?: string // 各社指定帳票

  // Step 1 - Risk Management Flags
  riskPinchEntanglement?: 'yes' | 'no' | '' // 挟まれ・巻込まれ
  riskVehicle?: 'yes' | 'no' | '' // 車輌
  riskElectricShock?: 'yes' | 'no' | '' // 感電
  riskHeavyObjects?: 'yes' | 'no' | '' // 重量物
  riskFall?: 'yes' | 'no' | '' // 墜落・転落
  riskHotWork?: 'yes' | 'no' | '' // 火気作業
  riskEnvironment?: 'yes' | 'no' | '' // 環境

  // Legacy fields
  creationDate?: string
  salesPerson?: string // Legacy - use constructionPersonInCharge

  // Step 2
  totalPersonnelDays: number
  scheduleDaysCount: number

  // Step 3
  raMode: 'FULL_RA' | 'CUSTOMER_FILE'

  // Step 3 - Uploaded File (for CUSTOMER_FILE)
  uploadedFileName?: string
  uploadedFileSize?: number
  uploadedFileType?: string

  // Step 4 (if FULL_RA)
  preconditionCount?: number

  // Step 5 (if FULL_RA)
  workProcessCount?: number
  hazardCount?: number
}

export interface SubmitConfirmationData {
  projectCode: string
  applicationNumber?: string // 申請番号 - Format: AP-{YYYY}-{NNNNN}
  projectSummary: ProjectSummary
  raMeetingStatus: RAMeetingStatus
  approvalRoute: ApprovalStep[]
  managerComment: string
}

export interface SubmitState {
  submitData: SubmitConfirmationData
  isLoading: boolean
  isSubmitting: boolean
  showConfirmModal: boolean
  errors: Record<string, string>
}
