/**
 * UI-012: Step 1 - Project Basic Info
 * Entity types
 */

export interface ProjectBasicInfo {
  // Section 1.1: Meiji Denki & Personnel Assignment
  companyName: string // 会社名（明治電機）- Auto-fill "明治電機工業株式会社"
  creator: string // 起票者 - Auto-logged from current user
  salesGroup: string // セールス - Required
  constructionPersonInCharge: string // 工事担当者 (CPIC) - Required
  cpicPhone: string // 工事担当者TEL - Required, auto-fill
  constructionManager: string // 工事責任者 (CM) - Required
  cmPhone: string // 工事責任者TEL - Required, auto-fill

  // Section 1.2: Basic Project Info
  customerOrderNo: string // 客先注文番号 - Required
  projectName: string // 工事名称 - Required, max 100 chars
  startDate: string // 工事期間（開始） - Required
  endDate: string // 工事期間（終了） - Required

  // Section 1.3: Client Information
  clientCode: string // 会社コード
  clientName: string // 会社名 - Required
  clientDepartment: string // 作業管理部署名 - Required
  contactName: string // 担当者名 - Required
  contactPhone: string // TEL - Required

  // Section 1.4: Contract Type
  contractType: 'prime' | 'sub' | '' // 請負区分 - Required: 元請/下請
  orderingCompany: string // 注文会社 - Required if 下請

  // Section 1.5: Contract Amount
  contractAmount: number | null // 工事請負金額 - Required

  // Section 1.6: Work Location
  factoryName: string // 工場名 - Required
  address: string // 住所 - Required
  buildingName: string // 建屋名 - Required
  workLocationPillar: string // 作業場所(柱位置) - Required
  siteManagementDept: string // 作業管理部署名 - Required
  siteManagerName: string // 管理部署担当者名 - Required
  siteManagerPhone: string // 管理部署担当者TEL - Required

  // Section 1.7: Construction Company
  internalReferenceNo: string // 当社件名親伝番 - Required
  constructionCompanyCode: string // 会社名（コード）
  constructionCompanyName: string // 会社名 - Required
  constructionContactPerson: string // 担当者
  constructionContactPhone: string // TEL
  workSupervisor: string // 作業責任者(安全衛生責任者) - Required
  supervisorMobilePhone: string // 携帯電話番号 - Required

  // Section 1.8: Labor Insurance
  laborInsuranceNo: string // 労災保険No. - Required, format: XXXXXXXXXXXXX-XXX
  workContentType: string // 労災作業内容 - Required

  // Section 1.9: Form Settings
  emergencyContactForm: string // 緊急連絡表設定 - Required
  workerListType: string // 作業者名簿・資格一覧表 - Required
  workInstructionsType: string // 作業指示書・KYM実施記録 - Required
  companySpecifiedForm: string // 各社指定帳票 - Required

  // Section 1.10: Risk Management Flags
  riskPinchEntanglement: 'yes' | 'no' | '' // 挟まれ・巻込まれ
  riskVehicle: 'yes' | 'no' | '' // 車輌
  riskElectricShock: 'yes' | 'no' | '' // 感電
  riskHeavyObjects: 'yes' | 'no' | '' // 重量物
  riskFall: 'yes' | 'no' | '' // 墜落・転落
  riskHotWork: 'yes' | 'no' | '' // 火気作業
  riskEnvironment: 'yes' | 'no' | '' // 環境

  // Legacy fields (for backward compatibility)
  projectCode: string // Auto-generated YY-NNNNN format
  customer: string // Deprecated - use clientName instead
  location: string // Deprecated - use factoryName/address instead
  salesPerson: string // Deprecated - use constructionPersonInCharge instead
}

export interface ProjectStep1State {
  formData: ProjectBasicInfo
  isLoading: boolean
  isSaving: boolean
  saveSuccess: boolean
  errors: Record<string, string>
  isDirty: boolean
  mode: 'blank' | 'copy' // From URL query
  copiedFromCode?: string // If mode=copy
}

export interface FormFieldConfig {
  key: keyof ProjectBasicInfo
  label: string
  type: 'text' | 'number' | 'date' | 'autocomplete'
  required: boolean
  readonly?: boolean
  maxLength?: number
  placeholder?: string
  rules?: Array<(value: any) => boolean | string>
}

export interface StepIndicator {
  step: number
  label: string
  isActive: boolean
  isCompleted: boolean
  isAccessible: boolean
  route?: string
}

export type ValidationErrors = Record<keyof ProjectBasicInfo, string>
