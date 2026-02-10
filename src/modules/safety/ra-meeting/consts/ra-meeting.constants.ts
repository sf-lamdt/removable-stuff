/**
 * UI-041: RA Meeting Management
 * Constants and mock data
 */

import type { RAMeetingProject } from '../entities/entities'

// Table headers (v6.2)
export const RA_MEETING_TABLE_HEADERS = [
  { title: '', key: 'checkbox', width: '50px', sortable: false },
  { title: '工事コード', key: 'code', width: '120px' },
  { title: '工事名称', key: 'name', width: '250px' },
  { title: '客先', key: 'customer', width: '150px' }, // v6.2: Changed from 担当事業所
  { title: '工事責任者', key: 'constructionManager', width: '120px' },
  { title: '部署', key: 'department', width: '120px' },
  { title: '申請日', key: 'submittedDate', width: '120px' }, // v6.2: Changed from ミーティング日
  { title: 'RAミーティング状況', key: 'status', width: '120px' } // v6.2: Changed from ステータス
]

// Filter options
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

// CM options for autocomplete (v5.6 - top 5 items shown by default)
export const CM_OPTIONS = ['工事太郎', '工事次郎', '工事三郎', '工事四郎', '工事五郎']

// Mock RA meeting data (v6.2)
export const MOCK_RA_PROJECTS: RAMeetingProject[] = [
  {
    code: 'K2025-001',
    name: '本社ビル電気工事',
    customer: 'Toyota自動車株式会社', // v6.2: 客先
    branchOffice: '東京本社', // Optional
    constructionManager: '工事太郎',
    department: '営業部',
    submittedDate: '2025/12/01', // v6.2: 申請日
    meetingDate: null,
    status: 'NOT_CONDUCTED'
  },
  {
    code: 'K2025-002',
    name: '工場改修工事',
    customer: 'Honda技研工業株式会社', // v6.2: 客先
    branchOffice: '大阪支社',
    constructionManager: '工事次郎',
    department: '技術部',
    submittedDate: '2025/12/05',
    meetingDate: null,
    status: 'NOT_CONDUCTED'
  },
  {
    code: 'K2025-003',
    name: 'オフィス配線工事',
    customer: 'Nissan自動車株式会社', // v6.2: 客先
    branchOffice: '名古屋支社',
    constructionManager: '工事三郎',
    department: '営業部',
    submittedDate: '2025/11/28',
    meetingDate: '2025-12-10',
    status: 'CONDUCTED'
  },
  {
    code: 'K2025-004',
    name: '倉庫電気設備工事',
    customer: 'Mazda自動車株式会社', // v6.2: 客先
    branchOffice: '福岡支社',
    constructionManager: '工事四郎',
    department: '技術部',
    submittedDate: '2025/11/30',
    meetingDate: '2025-12-15',
    status: 'CONDUCTED'
  },
  {
    code: 'K2025-005',
    name: '研究所空調工事',
    customer: 'Subaru株式会社', // v6.2: 客先
    branchOffice: '仙台支社',
    constructionManager: '工事五郎',
    department: '総務部',
    submittedDate: '2025/12/03',
    meetingDate: null,
    status: 'NOT_CONDUCTED'
  }
]

// Status labels
export const STATUS_LABELS: Record<string, string> = {
  NOT_CONDUCTED: '未実施',
  CONDUCTED: '実施済'
}

export const STATUS_COLORS: Record<string, string> = {
  NOT_CONDUCTED: 'grey',
  CONDUCTED: 'black'
}
