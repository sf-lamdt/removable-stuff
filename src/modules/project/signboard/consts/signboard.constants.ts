// Legacy constants (kept for backward compatibility)
export const PROJECT_OPTIONS = [
  { label: '25-00001｜ABC工事｜Toyota', value: '25-00001' },
  { label: '25-00002｜工場改修工事｜Honda', value: '25-00002' },
  { label: '25-00003｜オフィス配線工事｜Nissan', value: '25-00003' }
] as const

export const TEMPLATE_OPTIONS = [
  'Toyota - Format A',
  'Toyota - Format B',
  'Honda - Format A',
  'Nissan - Format A',
  'Generic - Standard'
] as const

// v6.1: Report Type Configuration
import type {
  ReportType,
  ReportSheetConfig,
  KojiKanbanFile,
  UploadHistory
} from '../entities/entities'

export const REPORT_TYPES: Array<{ value: ReportType; label: string }> = [
  { value: 'EMERGENCY_CONTACT', label: '緊急連絡表設定' },
  { value: 'WORKER_LIST', label: '作業者名簿・資格一覧表' },
  { value: 'WORK_INSTRUCTION', label: '作業指示書・KYM実施記録' },
  { value: 'COMPANY_FORM', label: '各社指定帳票' }
]

// Mock data: Current active file
export const MOCK_CURRENT_FILE: KojiKanbanFile = {
  id: 'file-001',
  filename: 'koji_kanban_master_v2.xlsx',
  file_path: '/files/koji_kanban_master_v2.xlsx',
  sheet_list: [
    'Data_Sheet',
    '緊急連絡表_DENSO',
    '連絡網_DENSO',
    '緊急連絡表_TOYOTA',
    '連絡網_TOYOTA',
    '緊急連絡表_標準',
    '作業者名簿_標準',
    '資格一覧_標準',
    '作業者名簿_TOYOTA',
    '資格一覧_TOYOTA',
    '作業者名簿_DENSO',
    '作業指示書_LO',
    'KYM_5段階',
    'KYM_標準',
    '帳票_DENSO_A',
    '帳票_DENSO_B',
    '帳票_DENSO_C',
    '帳票_TOYOTA_A',
    '帳票_TOYOTA_B',
    '帳票_AISIN',
    '帳票_標準'
  ],
  uploaded_by: '高橋太郎',
  uploaded_at: '2026-01-20T14:30:00Z',
  is_active: true
}

// Mock data: Report Sheet Configs by type
export const MOCK_REPORT_CONFIGS: Record<ReportType, ReportSheetConfig[]> = {
  EMERGENCY_CONTACT: [
    {
      id: 'config-001',
      report_type: 'EMERGENCY_CONTACT',
      option_name: '第1営業本部（デンソー用）',
      sheets: ['緊急連絡表_DENSO', '連絡網_DENSO'],
      is_active: true,
      display_order: 1
    },
    {
      id: 'config-002',
      report_type: 'EMERGENCY_CONTACT',
      option_name: '第1営業本部（トヨタ用）',
      sheets: ['緊急連絡表_TOYOTA', '連絡網_TOYOTA'],
      is_active: true,
      display_order: 2
    },
    {
      id: 'config-003',
      report_type: 'EMERGENCY_CONTACT',
      option_name: '一般',
      sheets: ['緊急連絡表_標準'],
      is_active: true,
      display_order: 3
    }
  ],
  WORKER_LIST: [
    {
      id: 'config-004',
      report_type: 'WORKER_LIST',
      option_name: '一般',
      sheets: ['作業者名簿_標準', '資格一覧_標準'],
      is_active: true,
      display_order: 1
    },
    {
      id: 'config-005',
      report_type: 'WORKER_LIST',
      option_name: 'TOYOTA用',
      sheets: ['作業者名簿_TOYOTA', '資格一覧_TOYOTA'],
      is_active: true,
      display_order: 2
    },
    {
      id: 'config-006',
      report_type: 'WORKER_LIST',
      option_name: 'DENSO用',
      sheets: ['作業者名簿_DENSO'],
      is_active: true,
      display_order: 3
    }
  ],
  WORK_INSTRUCTION: [
    {
      id: 'config-007',
      report_type: 'WORK_INSTRUCTION',
      option_name: 'ロックアウト＋5段階KYM',
      sheets: ['作業指示書_LO', 'KYM_5段階'],
      is_active: true,
      display_order: 1
    },
    {
      id: 'config-008',
      report_type: 'WORK_INSTRUCTION',
      option_name: '標準KYM',
      sheets: ['KYM_標準'],
      is_active: true,
      display_order: 2
    },
    {
      id: 'config-009',
      report_type: 'WORK_INSTRUCTION',
      option_name: '5段階KYM',
      sheets: ['KYM_5段階'],
      is_active: true,
      display_order: 3
    }
  ],
  COMPANY_FORM: [
    {
      id: 'config-010',
      report_type: 'COMPANY_FORM',
      option_name: 'デンソー',
      sheets: ['帳票_DENSO_A', '帳票_DENSO_B', '帳票_DENSO_C'],
      is_active: true,
      display_order: 1
    },
    {
      id: 'config-011',
      report_type: 'COMPANY_FORM',
      option_name: 'トヨタ',
      sheets: ['帳票_TOYOTA_A', '帳票_TOYOTA_B'],
      is_active: true,
      display_order: 2
    },
    {
      id: 'config-012',
      report_type: 'COMPANY_FORM',
      option_name: 'アイシン',
      sheets: ['帳票_AISIN'],
      is_active: true,
      display_order: 3
    },
    {
      id: 'config-013',
      report_type: 'COMPANY_FORM',
      option_name: '一般',
      sheets: ['帳票_標準'],
      is_active: true,
      display_order: 4
    }
  ]
}

// Mock data: Upload History
export const MOCK_UPLOAD_HISTORY: UploadHistory[] = [
  {
    id: 'history-001',
    filename: 'koji_kanban_master_v2.xlsx',
    uploaded_by: '高橋太郎',
    uploaded_at: '2026-01-20T14:30:00Z',
    file_path: '/files/koji_kanban_master_v2.xlsx',
    sheet_count: 15
  },
  {
    id: 'history-002',
    filename: 'koji_kanban_master_v1.xlsx',
    uploaded_by: '田中花子',
    uploaded_at: '2026-01-15T10:00:00Z',
    file_path: '/files/koji_kanban_master_v1.xlsx',
    sheet_count: 12
  },
  {
    id: 'history-003',
    filename: 'koji_kanban_initial.xlsx',
    uploaded_by: '佐藤一郎',
    uploaded_at: '2025-12-01T09:00:00Z',
    file_path: '/files/koji_kanban_initial.xlsx',
    sheet_count: 10
  }
]
