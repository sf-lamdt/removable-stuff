import type { LaborInsuranceRow, LaborInsuranceStatus } from '../export/entities/export.entities'
import { formatCurrency } from '@/common/helpers/helpers'

// --- Helpers ---
export function deepClone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T
}

// Deprecated: Use formatCurrency from @/common/helpers/helpers instead
// Kept for backward compatibility - yen() doesn't include ¥ prefix
export const yen = (v: number) => new Intl.NumberFormat('ja-JP').format(Math.round(Number(v || 0)))

// Re-export formatCurrency for convenience
export { formatCurrency }

export function downloadBlob(text: string, filename: string, mime: string) {
  const blob = new Blob([text], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

// --- Labels & Options ---
// v5.7: Only 3 statuses (NOT_APPLIED, APPLIED, EXCLUDED)
export const STATUS_LABELS: Record<LaborInsuranceStatus, string> = {
  NOT_APPLIED: '未申請',
  APPLIED: '申請済',
  EXCLUDED: '対象外'
}

export const DEPT_OPTIONS = [
  { title: 'すべて', value: 'ALL' },
  { title: '東京', value: 'TOKYO' },
  { title: '大阪', value: 'OSAKA' },
  { title: '名古屋', value: 'NAGOYA' },
  { title: 'その他', value: 'OTHER' }
] as const

export const STATUS_OPTIONS = [
  { title: 'すべて', value: 'ALL' },
  { title: '未申請', value: 'NOT_APPLIED' },
  { title: '申請済', value: 'APPLIED' },
  { title: '対象外', value: 'EXCLUDED' }
] as const

export const CATEGORY_OPTIONS = [
  { title: '361: 建設（建築・設備）', value: '361' },
  { title: '362: 建設（土木・舗装）', value: '362' },
  { title: '370: 水力発電・鉄道新設等', value: '370' }
] as const

// v5.7: Work Content Type options (D.17 専門工事業種)
export const WORK_CONTENT_TYPE_OPTIONS = [
  { title: 'すべて', value: 'ALL' },
  { title: '電気工事業', value: 'ELECTRIC' },
  { title: '機械器具設置工事業', value: 'MACHINERY' },
  { title: '管工事業', value: 'PIPING' },
  { title: '内装仕上工事業', value: 'INTERIOR' },
  { title: 'その他', value: 'OTHER' }
] as const

// v5.7: Completion Status options (完了登録)
export const COMPLETION_STATUS_OPTIONS = [
  { title: '全て', value: 'ALL' },
  { title: '完了', value: 'COMPLETED' },
  { title: '未完了', value: 'INCOMPLETE' }
] as const

export const LABOR_COST_RATE_BY_CATEGORY: Record<string, number> = {
  '361': 23,
  '362': 23,
  '370': 19
}

// --- Headers ---
export const LOG_HEADERS = [
  { title: '日時', key: 'at', sortable: false, width: 220 },
  { title: '操作', key: 'action', sortable: false, width: 200 },
  { title: '詳細', key: 'detail', sortable: false }
] as const

// v5.7: Updated headers - added 労災作業内容, removed 区分
export const SEARCH_HEADERS = [
  { title: '', key: 'select', sortable: false, width: 48 },
  { title: 'コード', key: 'code' },
  { title: '名称', key: 'name' },
  { title: '顧客', key: 'client' },
  { title: '金額', key: 'contractAmount' },
  { title: '期間', key: 'period', sortable: false },
  { title: '場所', key: 'location' },
  { title: '申請状況', key: 'status' },
  { title: '労災作業内容', key: 'workContentType' }
] as const

export const EXPORT_HEADERS = [
  { title: '日付', key: 'date' },
  { title: '工事コード', key: 'projectCode' },
  { title: '工事名称', key: 'projectName' },
  { title: '氏名', key: 'workerName' },
  { title: '役割', key: 'role' },
  { title: '時間', key: 'hours' }
] as const

// --- Mock Data ---
// v5.7: Updated mock data with workContentType and projectStatus/endDate
export const MOCK_ROWS: LaborInsuranceRow[] = [
  {
    code: 'P-001',
    name: '新宿ビル改修',
    client: 'ABC建設',
    location: '東京都新宿区',
    department: 'TOKYO',
    periodFrom: '2025-01-10',
    periodTo: '2025-02-28',
    status: 'NOT_APPLIED',
    category: '361',
    contractAmount: 18000000,
    siteAddress: '東京都新宿区西新宿1-1-1',
    additionAmount: 0,
    deductionAmount: 0,
    laborCostRate: 23,
    workContentType: 'ELECTRIC',
    projectStatus: 'INCOMPLETE',
    endDate: '2025-02-28',
    updatedAt: null
  },
  {
    code: 'P-002',
    name: '大阪倉庫新築',
    client: '関西ロジ',
    location: '大阪府大阪市',
    department: 'OSAKA',
    periodFrom: '2025-02-01',
    periodTo: '2025-04-30',
    status: 'APPLIED',
    category: '362',
    contractAmount: 42000000,
    siteAddress: '大阪府大阪市北区梅田2-2-2',
    additionAmount: 500000,
    deductionAmount: 0,
    laborCostRate: 23,
    workContentType: 'MACHINERY',
    projectStatus: 'COMPLETED',
    endDate: '2025-04-30',
    updatedAt: '2025-02-15T10:10:00Z'
  },
  {
    code: 'P-003',
    name: '名古屋設備更新',
    client: '中部工業',
    location: '愛知県名古屋市',
    department: 'NAGOYA',
    periodFrom: '2025-03-01',
    periodTo: '2025-03-25',
    status: 'EXCLUDED',
    category: '370',
    contractAmount: 12000000,
    siteAddress: '愛知県名古屋市中村区1-1-1',
    additionAmount: 0,
    deductionAmount: 100000,
    laborCostRate: 19,
    workContentType: 'PIPING',
    projectStatus: 'INCOMPLETE',
    endDate: '2025-03-25',
    updatedAt: null
  }
]
