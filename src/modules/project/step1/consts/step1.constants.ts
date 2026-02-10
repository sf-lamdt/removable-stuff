/**
 * UI-012: Step 1 - Project Basic Info
 * Constants and configurations
 */

import type { ProjectBasicInfo, FormFieldConfig, StepIndicator } from '../entities/entities'

// Default empty form data
export const EMPTY_PROJECT_BASIC_INFO: ProjectBasicInfo = {
  // Section 1.1: Meiji Denki & Personnel Assignment
  companyName: '明治電機工業株式会社', // Auto-fill
  creator: '', // Auto-logged from current user
  salesGroup: '第一営業',
  constructionPersonInCharge: '工事担当者A',
  cpicPhone: '052-123-4567',
  constructionManager: '工事太郎',
  cmPhone: '052-765-4321',

  // Section 1.2: Basic Project Info
  customerOrderNo: 'ORD-2025-0001',
  projectName: 'A電気工事',
  startDate: '2025-12-01',
  endDate: '2025-12-31',

  // Section 1.3: Client Information
  clientCode: 'CLT001',
  clientName: 'パナソニック株式会社',
  clientDepartment: '生産技術部',
  contactName: '田中太郎',
  contactPhone: '03-1234-5678',

  // Section 1.4: Contract Type
  contractType: 'prime',
  orderingCompany: '',

  // Section 1.5: Contract Amount
  contractAmount: 5000000,

  // Section 1.6: Work Location
  factoryName: '名古屋工場',
  address: '愛知県名古屋市中区栄1-1-1',
  buildingName: '第一工場棟',
  workLocationPillar: 'A-1～A-5',
  siteManagementDept: '施設管理部',
  siteManagerName: '山田花子',
  siteManagerPhone: '052-234-5678',

  // Section 1.7: Construction Company
  internalReferenceNo: '2025-001-A',
  constructionCompanyCode: 'CON001',
  constructionCompanyName: 'パナソニック中部支店',
  constructionContactPerson: '佐藤次郎',
  constructionContactPhone: '052-345-6789',
  workSupervisor: '高橋純也',
  supervisorMobilePhone: '090-1234-5678',

  // Section 1.6: Labor Insurance (v5.7: 労災作業内容 is required)
  laborInsuranceNo: '23114604680-000', // Default value as per FR5
  workContentType: '', // v5.7: Required - no default selection

  // Section 1.9: Form Settings
  emergencyContactForm: '標準テンプレート',
  workerListType: '一般',
  workInstructionsType: 'ロックアウト+5段階KYM',
  companySpecifiedForm: 'なし',

  // Section 1.10: Risk Management Flags
  riskPinchEntanglement: 'yes',
  riskVehicle: 'yes',
  riskElectricShock: 'yes',
  riskHeavyObjects: 'no',
  riskFall: 'yes',
  riskHotWork: 'no',
  riskEnvironment: 'no',

  // Legacy fields
  projectCode: '', // Will be auto-generated
  customer: '',
  location: '',
  salesPerson: ''
}

// 5-Step workflow indicators
export const STEP_INDICATORS: StepIndicator[] = [
  {
    step: 1,
    label: '工事基本',
    isActive: true,
    isCompleted: false,
    isAccessible: true,
    route: 'ui-012'
  },
  {
    step: 2,
    label: '作業日程',
    isActive: false,
    isCompleted: false,
    isAccessible: false,
    route: 'ui-013'
  },
  {
    step: 3,
    label: 'RA方式',
    isActive: false,
    isCompleted: false,
    isAccessible: false,
    route: 'ui-014'
  },
  {
    step: 4,
    label: 'RA前提条件',
    isActive: false,
    isCompleted: false,
    isAccessible: false, // Conditional: only if FULL_RA
    route: 'ui-015'
  },
  {
    step: 5,
    label: '危険源分析',
    isActive: false,
    isCompleted: false,
    isAccessible: false, // Conditional: only if FULL_RA
    route: 'ui-016'
  }
]

// Form field configurations
export const FORM_FIELDS: FormFieldConfig[] = [
  {
    key: 'projectCode',
    label: '工事コード',
    type: 'text',
    required: true,
    readonly: true,
    placeholder: 'YY-NNNNN (自動生成)'
  },
  {
    key: 'projectName',
    label: '工事名称',
    type: 'text',
    required: true,
    maxLength: 100,
    placeholder: '工事名称を入力してください'
  },
  {
    key: 'customer',
    label: '客先',
    type: 'autocomplete',
    required: false,
    placeholder: '客先を選択してください'
  },
  {
    key: 'location',
    label: '工事場所',
    type: 'autocomplete',
    required: false,
    placeholder: '工事場所を選択してください'
  },
  {
    key: 'startDate',
    label: '工事期間（開始）',
    type: 'date',
    required: false
  },
  {
    key: 'endDate',
    label: '工事期間（終了）',
    type: 'date',
    required: false
  },
  {
    key: 'contractAmount',
    label: '請負金額',
    type: 'number',
    required: false,
    placeholder: '金額を入力してください'
  },
  {
    key: 'salesGroup',
    label: 'セールス',
    type: 'autocomplete',
    required: false,
    placeholder: 'セールスを選択してください'
  },
  {
    key: 'salesPerson',
    label: '営業担当者',
    type: 'autocomplete',
    required: false,
    placeholder: '営業担当者を選択してください'
  },
  {
    key: 'constructionManager',
    label: '工事責任者',
    type: 'autocomplete',
    required: false,
    placeholder: '工事責任者を選択してください'
  }
]

// Master data for autocomplete (mock data)
export const CUSTOMER_OPTIONS = [
  'Toyota',
  'Honda',
  'Nissan',
  'Mazda',
  'Subaru',
  'Mitsubishi',
  'Suzuki',
  'Daihatsu'
]

export const LOCATION_OPTIONS = [
  '東京都',
  '大阪府',
  '愛知県',
  '神奈川県',
  '埼玉県',
  '千葉県',
  '福岡県',
  '北海道'
]

// Sales Group options
export const SALES_GROUP_OPTIONS = ['第一営業', '第二営業', '第三営業', '特販営業']

// Sales Person options by group
export const SALES_PERSON_BY_GROUP: Record<string, string[]> = {
  第一営業: ['山田太郎', '佐藤花子', '鈴木次郎'],
  第二営業: ['田中三郎', '高橋四郎', '渡辺五郎'],
  第三営業: ['伊藤六郎', '中村七郎', '小林八郎'],
  特販営業: ['加藤九郎', '吉田十郎']
}

// All sales person options (for backward compatibility)
export const SALES_PERSON_OPTIONS = [
  '山田太郎',
  '佐藤花子',
  '鈴木次郎',
  '田中三郎',
  '高橋四郎',
  '渡辺五郎',
  '伊藤六郎',
  '中村七郎',
  '小林八郎',
  '加藤九郎',
  '吉田十郎'
]

// Construction Manager options by sales group
export const CONSTRUCTION_MANAGER_BY_GROUP: Record<string, string[]> = {
  第一営業: ['工事太郎', '現場花子', '責任次郎'],
  第二営業: ['管理三郎', 'CM四郎', '工事太郎'],
  第三営業: ['現場花子', '責任次郎', '管理三郎'],
  特販営業: ['CM四郎', '工事太郎', '現場花子']
}

// Construction Manager options by sales person
export const CONSTRUCTION_MANAGER_BY_SALES: Record<string, string[]> = {
  山田太郎: ['工事太郎', '現場花子'],
  佐藤花子: ['責任次郎', '管理三郎'],
  鈴木次郎: ['CM四郎', '工事太郎'],
  田中三郎: ['現場花子', '責任次郎']
  // Add more as needed
}

export const CONSTRUCTION_MANAGER_OPTIONS = [
  '工事太郎',
  '現場花子',
  '責任次郎',
  '管理三郎',
  'CM四郎'
]

// Section 1.1: CPIC options (Construction Person in Charge)
export const CPIC_OPTIONS = ['工事担当者A', '工事担当者B', '工事担当者C', '工事担当者D']

// Section 1.4: Contract Type options
export const CONTRACT_TYPE_OPTIONS = [
  { title: '元請', value: 'prime' },
  { title: '下請', value: 'sub' }
]

// v5.7: Section 1.6: Work Content Type options (D.17 - 専門工事業種)
export const WORK_CONTENT_TYPE_OPTIONS = [
  'とび・土工・コンクリート工事業',
  '電気工事業',
  '管工事業',
  '機械器具設置工事業',
  '電気通信工事業',
  'その他'
]

// Section 1.9: Form Settings options
export const EMERGENCY_CONTACT_FORM_OPTIONS = [
  '標準テンプレート',
  'クライアントA専用',
  'クライアントB専用'
]

export const WORKER_LIST_TYPE_OPTIONS = ['一般', 'クライアントA専用', 'クライアントB専用']

export const WORK_INSTRUCTIONS_TYPE_OPTIONS = [
  'ロックアウト+5段階KYM',
  'ロックアウト+4段階KYM',
  '5段階KYMのみ',
  'その他'
]

export const COMPANY_SPECIFIED_FORM_OPTIONS = [
  'なし',
  'クライアントA専用帳票',
  'クライアントB専用帳票'
]

// Section 1.10: Risk Management options
export const RISK_YES_NO_OPTIONS = [
  { title: '有', value: 'yes' },
  { title: '無', value: 'no' }
]

// Validation rules
export const VALIDATION_RULES = {
  projectName: [
    (v: string) => !!v || '工事名称は必須です',
    (v: string) => (v && v.length <= 100) || '工事名称は100文字以内で入力してください'
  ],
  contractAmount: [(v: number | null) => v === null || v >= 0 || '金額は0以上で入力してください'],
  dateRange: [
    (start: string, end: string) => {
      if (!start || !end) return true
      return new Date(start) <= new Date(end) || '終了日は開始日以降を選択してください'
    }
  ]
}

// Auto-generate project code (YY-NNNNN format)
export const generateProjectCode = (): string => {
  const year = new Date().getFullYear().toString().slice(-2)
  const randomNum = Math.floor(Math.random() * 100000)
    .toString()
    .padStart(5, '0')
  return `${year}-${randomNum}`
}
