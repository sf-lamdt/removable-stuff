export type LaborInsuranceStatus = 'NOT_APPLIED' | 'APPLIED' | 'SUBMITTED'
export type LaborInsuranceCategory = '361' | '362' | '370'
export type DeptCode = 'ALL' | 'TOKYO' | 'OSAKA' | 'NAGOYA' | 'OTHER'

export type LaborInsuranceRow = {
  code: string
  name: string
  client: string
  amount: number
  periodFrom: string // YYYY-MM-DD
  periodTo: string // YYYY-MM-DD
  location: string
  status: LaborInsuranceStatus
  category: LaborInsuranceCategory
  department: DeptCode
}

export const STATUS_LABELS: Record<LaborInsuranceStatus, string> = {
  NOT_APPLIED: '未申請',
  APPLIED: '申請済',
  SUBMITTED: '提出完了'
}

export const STATUS_COLOR: Record<LaborInsuranceStatus, string> = {
  NOT_APPLIED: 'warning',
  APPLIED: 'info',
  SUBMITTED: 'success'
}

export const DEPT_OPTIONS = [
  { title: 'すべて', value: 'ALL' },
  { title: '東京', value: 'TOKYO' },
  { title: '大阪', value: 'OSAKA' },
  { title: '名古屋', value: 'NAGOYA' },
  { title: 'その他', value: 'OTHER' }
] as const

export const MOCK_LABOR_INSURANCE: LaborInsuranceRow[] = [
  {
    code: 'P-001',
    name: '新宿ビル改修',
    client: 'ABC建設',
    amount: 18000000,
    periodFrom: '2025-01-10',
    periodTo: '2025-02-28',
    location: '東京都新宿区',
    status: 'NOT_APPLIED',
    category: '361',
    department: 'TOKYO'
  },
  {
    code: 'P-002',
    name: '大阪倉庫新築',
    client: '関西ロジ',
    amount: 42000000,
    periodFrom: '2025-02-01',
    periodTo: '2025-04-30',
    location: '大阪府大阪市',
    status: 'APPLIED',
    category: '362',
    department: 'OSAKA'
  },
  {
    code: 'P-003',
    name: '名古屋設備更新',
    client: '中部工業',
    amount: 12000000,
    periodFrom: '2025-03-01',
    periodTo: '2025-03-25',
    location: '愛知県名古屋市',
    status: 'SUBMITTED',
    category: '370',
    department: 'NAGOYA'
  }
]

export function formatYmd(iso?: string | null) {
  if (!iso) return '—'
  return iso.slice(0, 10)
}

export function formatMoneyJPY(v: number) {
  return new Intl.NumberFormat('ja-JP').format(v)
}

export function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
