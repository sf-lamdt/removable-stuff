/**
 * UI-044: Safety Reports
 * Constants and mock data
 */

import type { SafetyReportData } from '../entities/entities'

// Report type options (v5.7)
export const REPORT_TYPE_OPTIONS = [
  { title: '日付別工事人員一覧', value: 'DAILY_WORKER_LIST' },
  { title: '工事RA情報（定型データ抽出）', value: 'RA_DETAIL_EXTRACTION' }
]

// Department options
export const DEPARTMENT_OPTIONS = ['すべて', '営業部', '技術部', '総務部', '安全推進課']

// Branch Office options (v5.6)
export const BRANCH_OFFICE_OPTIONS = [
  'すべて',
  '東京本社',
  '大阪支社',
  '名古屋支社',
  '福岡支社',
  '仙台支社'
]

// Status options
export const STATUS_OPTIONS = ['すべて', 'RAミーティング実施未実施', '期限超過']

// Mock report data
export const MOCK_REPORT_DATA: SafetyReportData = {
  totalProjects: 45,
  raMeetingCompleted: 40,
  raMeetingPending: 5,
  overdueProjects: 3,
  hazardsIdentified: 127,
  safetyMeasuresImplemented: 215
}
