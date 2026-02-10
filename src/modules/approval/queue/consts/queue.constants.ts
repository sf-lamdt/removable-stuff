/**
 * UI-030: Approval Queue
 * Constants and mock data
 */

import type { ApprovalQueueItem, DeleteApprovalQueueItem } from '../entities/entities'

// Table headers for Project Approval Queue (工事承認待ち) - v5.6
export const PROJECT_APPROVAL_HEADERS = [
  { title: '工事コード', key: 'projectCode', sortable: true },
  { title: '工事名称', key: 'projectName', sortable: true },
  { title: '工事責任者', key: 'constructionManager', sortable: true },
  { title: '工事担当者', key: 'cpic', sortable: true }, // v5.6: Show CPIC instead of Submitter
  { title: '申請日', key: 'submittedDate', sortable: true },
  { title: '部署', key: 'department', sortable: true },
  { title: '操作', key: 'actions', sortable: false, width: 150 }
]

// Table headers for Delete Approval Queue (削除承認待ち)
export const DELETE_APPROVAL_HEADERS = [
  { title: '工事コード', key: 'projectCode', sortable: true },
  { title: '工事名称', key: 'projectName', sortable: true },
  { title: 'ステータス', key: 'status', sortable: true },
  { title: '削除申請者', key: 'deleteRequester', sortable: true },
  { title: '申請日', key: 'requestDate', sortable: true },
  { title: '削除理由', key: 'deleteReason', sortable: false },
  { title: '操作', key: 'actions', sortable: false, width: 150 }
]

// Filter options
export const DEPARTMENT_OPTIONS = [
  'すべて',
  '営業部',
  '工事部',
  '総務部',
  '安全管理部',
  'システム管理部'
]

// Mock Construction Manager options (would come from API in real app)
export const CONSTRUCTION_MANAGER_OPTIONS = [
  'すべて',
  '工事太郎',
  '工事次郎',
  '工事三郎',
  '工事四郎',
  '工事五郎'
]

// Stage labels for delete approval
export const DELETE_STAGE_LABELS: Record<string, string> = {
  DELETE_WAITING_STAGE1: '第1段階 (承認者)',
  DELETE_WAITING_STAGE2: '第2段階 (工事安全)'
}

// Mock project approval queue data (SUBMITTED projects) - v5.6
export const MOCK_PROJECT_APPROVAL_QUEUE: ApprovalQueueItem[] = [
  {
    projectCode: '25-00004',
    projectName: 'JKL工事 - データセンター新設',
    constructionManager: '工事四郎',
    cpic: '佐藤一郎', // v5.6: CPIC (工事担当者)
    submittedDate: new Date('2025-12-20'),
    department: '営業部'
  },
  {
    projectCode: '25-00005',
    projectName: 'MNO工事 - オフィスビル改修',
    constructionManager: '工事五郎',
    cpic: '高橋花子', // v5.6: CPIC (工事担当者)
    submittedDate: new Date('2025-12-22'),
    department: '工事部'
  },
  {
    projectCode: '25-00006',
    projectName: 'PQR工事 - 工場電気設備更新',
    constructionManager: '工事六郎',
    cpic: '田中美咲', // v5.6: CPIC (工事担当者)
    submittedDate: new Date('2025-12-23'),
    department: '営業部'
  },
  {
    projectCode: '25-00007',
    projectName: 'STU工事 - 商業施設照明工事',
    constructionManager: '工事七郎',
    cpic: '山本健一', // v5.6: CPIC (工事担当者)
    submittedDate: new Date('2025-12-24'),
    department: '営業部'
  },
  {
    projectCode: '25-00008',
    projectName: 'VWX工事 - マンション共用部改修',
    constructionManager: '工事八郎',
    cpic: '鈴木太郎', // v5.6: CPIC (工事担当者)
    submittedDate: new Date('2025-12-25'),
    department: '工事部'
  }
]

// Mock delete approval queue data (DELETE_WAITING projects)
export const MOCK_DELETE_APPROVAL_QUEUE: DeleteApprovalQueueItem[] = [
  {
    projectCode: '25-00001',
    projectName: 'ABC工事 - オフィスビル新築',
    status: 'DELETE_WAITING_STAGE1',
    deleteRequester: '工事太郎',
    requestDate: new Date('2025-12-18'),
    deleteReason: '工事計画の変更により不要となったため'
  },
  {
    projectCode: '25-00002',
    projectName: 'DEF工事 - 工場改修',
    status: 'DELETE_WAITING_STAGE1',
    deleteRequester: '工事次郎',
    requestDate: new Date('2025-12-19'),
    deleteReason: '予算削減のためキャンセル'
  },
  {
    projectCode: '25-00003',
    projectName: 'GHI工事 - マンション電気工事',
    status: 'DELETE_WAITING_STAGE2',
    deleteRequester: '工事三郎',
    requestDate: new Date('2025-12-15'),
    deleteReason: '客先からの要請により削除'
  }
]
