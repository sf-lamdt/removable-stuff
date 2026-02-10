import type { ProjectItem, TableHeader, StatusColor } from '../entities/entities'

// Table headers configuration
export const TABLE_HEADERS: TableHeader[] = [
  { title: '工事コード', key: 'code' },
  { title: '工事名称', key: 'name' },
  { title: '客先', key: 'customer' },
  { title: '工事責任者', key: 'manager' },
  { title: '工事期間', key: 'period' },
  { title: 'RAミーティング実施', key: 'raMeeting' },
  { title: 'ステータス', key: 'status' },
  { title: '操作 ', key: 'actions', sortable: false }
]

// Dropdown options
export const CUSTOMER_OPTIONS = [
  'すべて',
  'トヨタ自動車',
  'ホンダ技研',
  '日産自動車',
  'マツダ',
  'スバル'
]

export const STATUS_OPTIONS = [
  'すべて',
  '一時保存',
  '申請待ち中',
  '申請中',
  '承認済',
  '削除申請中',
  '完了',
  '削除済',
  '却下',
  'RAミーティング実施未実施'
]

// Organization hierarchy options (v6.0)
export interface OrgOption {
  code: string
  name: string
}

export interface OrgDepartmentOption extends OrgOption {
  divisionCode: string
}

export interface OrgSectionOption extends OrgOption {
  departmentCode: string
}

export const DIVISION_OPTIONS: OrgOption[] = [
  { code: 'ALL', name: 'すべて' },
  { code: 'ENG', name: 'エンジニアリング事業本部' },
  { code: 'SALES1', name: '第1営業本部' },
  { code: 'SALES2', name: '第2営業本部' },
  { code: 'SALES3', name: '第3営業本部' },
  { code: 'SALES4', name: '第4営業本部' },
  { code: 'SALES5', name: '第5営業本部' },
  { code: 'SOLUTION', name: 'ソリューション事業本部' }
]

export const DEPARTMENT_OPTIONS: OrgDepartmentOption[] = [
  { code: 'ALL', name: 'すべて', divisionCode: 'ALL' },
  // エンジニアリング事業本部
  { code: 'ENG_SALES', name: '営業部', divisionCode: 'ENG' },
  { code: 'ENG_ENERGY', name: 'エネルギー事業推進部', divisionCode: 'ENG' },
  { code: 'ENG_SALES1', name: '第1営業部', divisionCode: 'ENG' },
  { code: 'ENG_SALES2', name: '第2営業部', divisionCode: 'ENG' },
  { code: 'ENG_SALES3', name: '第3営業部', divisionCode: 'ENG' },
  { code: 'ENG_TOYOHASHI', name: '豊橋営業所', divisionCode: 'ENG' },
  { code: 'ENG_HQ', name: '本社営業部', divisionCode: 'ENG' },
  { code: 'ENG_YOKKAICHI', name: '四日市営業所', divisionCode: 'ENG' },
  { code: 'ENG_SPECIAL', name: '特約営業部', divisionCode: 'ENG' },
  // 第1営業本部
  { code: 'SALES1_DEVICE1', name: '第1産機デバイス営業部', divisionCode: 'SALES1' },
  { code: 'SALES1_DEVICE2', name: '第2産機デバイス営業部', divisionCode: 'SALES1' },
  { code: 'SALES1_TOKYO', name: '東京営業部', divisionCode: 'SALES1' },
  { code: 'SALES1_WEST_TOKYO', name: '西東京営業所', divisionCode: 'SALES1' },
  // 第2営業本部
  { code: 'SALES2_EAST', name: '東日本営業部', divisionCode: 'SALES2' },
  // 第3営業本部
  { code: 'SALES3_OSAKA', name: '大阪営業部', divisionCode: 'SALES3' },
  { code: 'SALES3_FUKUOKA', name: '福岡営業所', divisionCode: 'SALES3' },
  // ソリューション事業本部
  { code: 'SOL_CONTROL', name: '制御システム部', divisionCode: 'SOLUTION' },
  { code: 'SOL_MEASURE', name: '計測システム部', divisionCode: 'SOLUTION' },
  { code: 'SOL_LOGISTICS', name: 'ロジスティクスソリューション部', divisionCode: 'SOLUTION' },
  { code: 'SOL_MOBILITY', name: 'モビリティーソリューション部', divisionCode: 'SOLUTION' },
  { code: 'SOL_IMPLEMENT', name: '実装システム部', divisionCode: 'SOLUTION' }
]

export const SECTION_OPTIONS: OrgSectionOption[] = [
  { code: 'ALL', name: 'すべて', departmentCode: 'ALL' },
  // 営業部（ENG_SALES）
  { code: 'ENG_SALES_SEC1', name: '第1課', departmentCode: 'ENG_SALES' },
  { code: 'ENG_SALES_SEC2', name: '第2課', departmentCode: 'ENG_SALES' },
  // 第1営業部（ENG_SALES1）
  { code: 'ENG_SALES1_SEC1', name: '第1課', departmentCode: 'ENG_SALES1' },
  { code: 'ENG_SALES1_SALES_ROOM', name: '営業室', departmentCode: 'ENG_SALES1' },
  // 東京営業部（SALES1_TOKYO）
  { code: 'SALES1_TOKYO_SEC1', name: '第1課', departmentCode: 'SALES1_TOKYO' },
  { code: 'SALES1_TOKYO_SEC2', name: '第2課', departmentCode: 'SALES1_TOKYO' },
  // 制御システム部（SOL_CONTROL）
  { code: 'SOL_CONTROL_DESIGN', name: '設計課', departmentCode: 'SOL_CONTROL' },
  { code: 'SOL_CONTROL_TECH', name: '技術課', departmentCode: 'SOL_CONTROL' },
  // 計測システム部（SOL_MEASURE）
  { code: 'SOL_MEASURE_SEC1', name: '第1課', departmentCode: 'SOL_MEASURE' }
]

// Mock project data (will be replaced with API calls)
// Using project codes that match ProjectDetailView mock data
export const MOCK_PROJECTS: ProjectItem[] = [
  {
    code: 'K2025-001',
    name: '新工場建設電気工事（下書き）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES',
    section: 'ENG_SALES_SEC1',
    status: '一時保存', // DRAFT - 編集, 削除
    raMeetingStatus: '未実施',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎',
    // v6.2 - New fields
    factoryName: '第一工場',
    vendorName: 'ABC電機',
    supervisorPhone: '090-1234-5678',
    contactName: '鈴木太郎',
    contactPhone: '03-1234-5678',
    stepProgress: {
      step1: true,
      step2: true,
      step3: false,
      step4: false,
      step5: false
    },
    versionHistory: [{ version: 'v1', status: '一時保存', date: '2025/12/01', isCurrent: true }]
  },
  {
    code: 'K2025-002',
    name: '新工場建設電気工事（申請待ち）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES',
    section: 'ENG_SALES_SEC2',
    status: '申請待ち中', // AWAITING_SUBMISSION - 編集, 削除申請, 申請
    raMeetingStatus: '未実施',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2025-005',
    name: '新工場建設電気工事（申請中）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES',
    section: 'ENG_SALES_SEC1',
    status: '申請中', // SUBMITTED - View only (locked)
    raMeetingStatus: '未実施',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2025-004',
    name: '新工場建設電気工事（承認済）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES1',
    section: 'ENG_SALES1_SEC1',
    status: '承認後', // APPROVED - 編集 (new version), 削除申請, 完了登録
    raMeetingStatus: '実施済',
    contractAmount: 10000000,
    version: 'v3',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎',
    // v6.2 - New fields
    factoryName: '第一工場',
    vendorName: 'ABC電機',
    supervisorPhone: '090-1234-5678',
    contactName: '鈴木太郎',
    contactPhone: '03-1234-5678',
    stepProgress: {
      step1: true,
      step2: true,
      step3: true,
      step4: true,
      step5: true
    },
    versionHistory: [
      { version: 'v3', status: '承認後', date: '2025/12/20', isCurrent: true },
      { version: 'v2', status: '承認済', date: '2025/12/10' },
      { version: 'v1', status: '承認済', date: '2025/12/01' }
    ]
  },
  {
    code: 'K2025-006',
    name: '本社ビル改修工事（削除申請中）',
    customer: 'ソニー株式会社',
    period: '2025-04-01 ~ 2025-06-30',
    manager: '佐藤次郎',
    cpic: '佐藤花子',
    division: 'ENGINEERING',
    department: 'SALES1_TOKYO',
    section: 'SALES1_TOKYO_SEC1',
    status: '削除申請中', // DELETE_WAITING - View only + Approval actions (承認/却下) for authorized approvers
    raMeetingStatus: '実施済'
  },
  {
    code: 'K2025-003',
    name: '新工場建設電気工事（完了）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES1',
    section: 'ENG_SALES1_SALES_ROOM',
    status: '完了', // COMPLETED - View only (terminal)
    raMeetingStatus: '実施済',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2024-098',
    name: '東京支社電気工事（完了）',
    customer: 'キヤノン株式会社',
    period: '2024-10-01 ~ 2024-12-25',
    manager: '中村太一',
    cpic: '伊藤健',
    division: 'SOLUTION',
    department: 'SOL_CONTROL',
    section: 'SOL_CONTROL_TECH',
    status: '完了', // COMPLETED - View only (terminal)
    raMeetingStatus: '実施済',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2025-007',
    name: '工場設備更新工事（却下）',
    customer: 'ホンダ技研',
    period: '2025-05-01 ~ 2025-07-31',
    manager: '鈴木一郎',
    cpic: '高橋純也',
    division: 'SOLUTION',
    department: 'SOL_MEASURE',
    section: 'SOL_MEASURE_SEC1',
    status: '却下', // REJECTED - Can be edited and resubmitted
    raMeetingStatus: '未実施',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2024-099',
    name: '旧工場解体工事（削除済）',
    customer: 'パナソニック株式会社',
    period: '2024-08-01 ~ 2024-10-31',
    manager: '中村太一',
    cpic: '伊藤健',
    division: 'SOLUTION',
    department: 'SOL_CONTROL',
    section: 'SOL_CONTROL_DESIGN',
    status: '削除済', // DELETED - View only (Admin only)
    raMeetingStatus: '実施済',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2025-001',
    name: '新工場建設電気工事（下書き）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES',
    section: 'ENG_SALES_SEC1',
    status: '一時保存', // DRAFT - 編集, 削除
    raMeetingStatus: '未実施',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎',
    // v6.2 - New fields
    factoryName: '第一工場',
    vendorName: 'ABC電機',
    supervisorPhone: '090-1234-5678',
    contactName: '鈴木太郎',
    contactPhone: '03-1234-5678',
    stepProgress: {
      step1: true,
      step2: true,
      step3: false,
      step4: false,
      step5: false
    },
    versionHistory: [{ version: 'v1', status: '一時保存', date: '2025/12/01', isCurrent: true }]
  },
  {
    code: 'K2025-002',
    name: '新工場建設電気工事（申請待ち）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES',
    section: 'ENG_SALES_SEC2',
    status: '申請待ち中', // AWAITING_SUBMISSION - 編集, 削除申請, 申請
    raMeetingStatus: '未実施',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2025-005',
    name: '新工場建設電気工事（申請中）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES',
    section: 'ENG_SALES_SEC1',
    status: '申請中', // SUBMITTED - View only (locked)
    raMeetingStatus: '未実施',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2025-004',
    name: '新工場建設電気工事（承認済）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES1',
    section: 'ENG_SALES1_SEC1',
    status: '承認後', // APPROVED - 編集 (new version), 削除申請, 完了登録
    raMeetingStatus: '実施済',
    contractAmount: 10000000,
    version: 'v3',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎',
    // v6.2 - New fields
    factoryName: '第一工場',
    vendorName: 'ABC電機',
    supervisorPhone: '090-1234-5678',
    contactName: '鈴木太郎',
    contactPhone: '03-1234-5678',
    stepProgress: {
      step1: true,
      step2: true,
      step3: true,
      step4: true,
      step5: true
    },
    versionHistory: [
      { version: 'v3', status: '承認後', date: '2025/12/20', isCurrent: true },
      { version: 'v2', status: '承認済', date: '2025/12/10' },
      { version: 'v1', status: '承認済', date: '2025/12/01' }
    ]
  },
  {
    code: 'K2025-006',
    name: '本社ビル改修工事（削除申請中）',
    customer: 'ソニー株式会社',
    period: '2025-04-01 ~ 2025-06-30',
    manager: '佐藤次郎',
    cpic: '佐藤花子',
    division: 'ENGINEERING',
    department: 'SALES1_TOKYO',
    section: 'SALES1_TOKYO_SEC1',
    status: '削除申請中', // DELETE_WAITING - View only + Approval actions (承認/却下) for authorized approvers
    raMeetingStatus: '実施済'
  },
  {
    code: 'K2025-003',
    name: '新工場建設電気工事（完了）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES1',
    section: 'ENG_SALES1_SALES_ROOM',
    status: '完了', // COMPLETED - View only (terminal)
    raMeetingStatus: '実施済',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2024-098',
    name: '東京支社電気工事（完了）',
    customer: 'キヤノン株式会社',
    period: '2024-10-01 ~ 2024-12-25',
    manager: '中村太一',
    cpic: '伊藤健',
    division: 'SOLUTION',
    department: 'SOL_CONTROL',
    section: 'SOL_CONTROL_TECH',
    status: '完了', // COMPLETED - View only (terminal)
    raMeetingStatus: '実施済',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2025-007',
    name: '工場設備更新工事（却下）',
    customer: 'ホンダ技研',
    period: '2025-05-01 ~ 2025-07-31',
    manager: '鈴木一郎',
    cpic: '高橋純也',
    division: 'SOLUTION',
    department: 'SOL_MEASURE',
    section: 'SOL_MEASURE_SEC1',
    status: '却下', // REJECTED - Can be edited and resubmitted
    raMeetingStatus: '未実施',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2024-099',
    name: '旧工場解体工事（削除済）',
    customer: 'パナソニック株式会社',
    period: '2024-08-01 ~ 2024-10-31',
    manager: '中村太一',
    cpic: '伊藤健',
    division: 'SOLUTION',
    department: 'SOL_CONTROL',
    section: 'SOL_CONTROL_DESIGN',
    status: '削除済', // DELETED - View only (Admin only)
    raMeetingStatus: '実施済',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2025-001',
    name: '新工場建設電気工事（下書き）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES',
    section: 'ENG_SALES_SEC1',
    status: '一時保存', // DRAFT - 編集, 削除
    raMeetingStatus: '未実施',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎',
    // v6.2 - New fields
    factoryName: '第一工場',
    vendorName: 'ABC電機',
    supervisorPhone: '090-1234-5678',
    contactName: '鈴木太郎',
    contactPhone: '03-1234-5678',
    stepProgress: {
      step1: true,
      step2: true,
      step3: false,
      step4: false,
      step5: false
    },
    versionHistory: [{ version: 'v1', status: '一時保存', date: '2025/12/01', isCurrent: true }]
  },
  {
    code: 'K2025-002',
    name: '新工場建設電気工事（申請待ち）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES',
    section: 'ENG_SALES_SEC2',
    status: '申請待ち中', // AWAITING_SUBMISSION - 編集, 削除申請, 申請
    raMeetingStatus: '未実施',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2025-005',
    name: '新工場建設電気工事（申請中）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES',
    section: 'ENG_SALES_SEC1',
    status: '申請中', // SUBMITTED - View only (locked)
    raMeetingStatus: '未実施',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2025-004',
    name: '新工場建設電気工事（承認済）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES1',
    section: 'ENG_SALES1_SEC1',
    status: '承認後', // APPROVED - 編集 (new version), 削除申請, 完了登録
    raMeetingStatus: '実施済',
    contractAmount: 10000000,
    version: 'v3',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎',
    // v6.2 - New fields
    factoryName: '第一工場',
    vendorName: 'ABC電機',
    supervisorPhone: '090-1234-5678',
    contactName: '鈴木太郎',
    contactPhone: '03-1234-5678',
    stepProgress: {
      step1: true,
      step2: true,
      step3: true,
      step4: true,
      step5: true
    },
    versionHistory: [
      { version: 'v3', status: '承認後', date: '2025/12/20', isCurrent: true },
      { version: 'v2', status: '承認済', date: '2025/12/10' },
      { version: 'v1', status: '承認済', date: '2025/12/01' }
    ]
  },
  {
    code: 'K2025-006',
    name: '本社ビル改修工事（削除申請中）',
    customer: 'ソニー株式会社',
    period: '2025-04-01 ~ 2025-06-30',
    manager: '佐藤次郎',
    cpic: '佐藤花子',
    division: 'ENGINEERING',
    department: 'SALES1_TOKYO',
    section: 'SALES1_TOKYO_SEC1',
    status: '削除申請中', // DELETE_WAITING - View only + Approval actions (承認/却下) for authorized approvers
    raMeetingStatus: '実施済'
  },
  {
    code: 'K2025-003',
    name: '新工場建設電気工事（完了）',
    customer: 'トヨタ自動車株式会社',
    period: '2025-03-01 ~ 2025-08-31',
    manager: '山田太郎',
    cpic: '田中次郎',
    division: 'ENGINEERING',
    department: 'ENG_SALES1',
    section: 'ENG_SALES1_SALES_ROOM',
    status: '完了', // COMPLETED - View only (terminal)
    raMeetingStatus: '実施済',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2024-098',
    name: '東京支社電気工事（完了）',
    customer: 'キヤノン株式会社',
    period: '2024-10-01 ~ 2024-12-25',
    manager: '中村太一',
    cpic: '伊藤健',
    division: 'SOLUTION',
    department: 'SOL_CONTROL',
    section: 'SOL_CONTROL_TECH',
    status: '完了', // COMPLETED - View only (terminal)
    raMeetingStatus: '実施済',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2025-007',
    name: '工場設備更新工事（却下）',
    customer: 'ホンダ技研',
    period: '2025-05-01 ~ 2025-07-31',
    manager: '鈴木一郎',
    cpic: '高橋純也',
    division: 'SOLUTION',
    department: 'SOL_MEASURE',
    section: 'SOL_MEASURE_SEC1',
    status: '却下', // REJECTED - Can be edited and resubmitted
    raMeetingStatus: '未実施',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  },
  {
    code: 'K2024-099',
    name: '旧工場解体工事（削除済）',
    customer: 'パナソニック株式会社',
    period: '2024-08-01 ~ 2024-10-31',
    manager: '中村太一',
    cpic: '伊藤健',
    division: 'SOLUTION',
    department: 'SOL_CONTROL',
    section: 'SOL_CONTROL_DESIGN',
    status: '削除済', // DELETED - View only (Admin only)
    raMeetingStatus: '実施済',
    contractAmount: 100000000,
    version: 'v1',
    taskCount: 10,
    raMethod: '自社実施',
    hazardCount: 10,
    cm: '山田太郎',
    salesPerson: '営業太郎'
  }
]

// Status color mapping
export const STATUS_COLOR_MAP: Record<string, StatusColor> = {
  一時保存: 'warning', // DRAFT
  申請待ち中: 'orange', // AWAITING_SUBMISSION
  申請中: 'info', // SUBMITTED
  承認済: 'success', // APPROVED
  削除申請中: 'error', // DELETE_WAITING
  完了: 'default', // COMPLETED
  削除済: 'default', // DELETED
  却下: 'error', // REJECTED
  RAミーティング実施未実施: 'warning' // RA Meeting Not Conducted
}
