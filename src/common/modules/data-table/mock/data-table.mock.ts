/**
 * DATA TABLE MOCK DATA (P-08-06)
 *
 * Mock data for testing the shared data table pattern.
 * Used during development when real APIs are not available.
 */

import type { TableRowItem, PaginationMeta } from '../entities/entities'
import {
  DEFAULT_PAGE_SIZE,
  STATUS_BADGE_COLORS,
  STATUS_BADGE_LABELS
} from '../consts/data-table.constants'

// ==================== Sample Row Types ====================

export interface MockProjectRow extends TableRowItem {
  projectCode: string
  projectName: string
  customerName: string
  managerName: string
  projectStartDate: string
  projectEndDate: string
  raMeetingStatus: '実施済' | '未実施'
  status: string
  statusDisplay: string
}

// ==================== Mock Items ====================

export const MOCK_DATA_TABLE_ITEMS: MockProjectRow[] = [
  {
    id: 'pj-001',
    projectCode: 'PJ-2026-00001',
    projectName: '新宿再開発プロジェクト Phase 1',
    customerName: '株式会社大成建設',
    managerName: '田中 太郎',
    projectStartDate: '2026/04/01',
    projectEndDate: '2027/03/31',
    raMeetingStatus: '実施済',
    status: 'APPROVED',
    statusDisplay: '承認済'
  },
  {
    id: 'pj-002',
    projectCode: 'PJ-2026-00002',
    projectName: '札幌オフィス新建屋',
    customerName: '札幌 строительство',
    managerName: '佐藤 花子',
    projectStartDate: '2026/05/01',
    projectEndDate: '2027/02/28',
    raMeetingStatus: '未実施',
    status: 'AWAITING_SUBMISSION',
    statusDisplay: '申請待ち'
  },
  {
    id: 'pj-003',
    projectCode: 'PJ-2026-00003',
    projectName: '福岡天神再開発',
    customerName: '福岡地所株式会社',
    managerName: '鈴木 一郎',
    projectStartDate: '2026/06/01',
    projectEndDate: '2027/09/30',
    raMeetingStatus: '実施済',
    status: 'DRAFT',
    statusDisplay: '一時保存中'
  },
  {
    id: 'pj-004',
    projectCode: 'PJ-2026-00004',
    projectName: '名古屋工場改修工事',
    customerName: '中部電力株式会社',
    managerName: '高橋 次郎',
    projectStartDate: '2026/03/01',
    projectEndDate: '2026/12/31',
    raMeetingStatus: '実施済',
    status: 'SUBMITTED',
    statusDisplay: '承認待ち'
  },
  {
    id: 'pj-005',
    projectCode: 'PJ-2026-00005',
    projectName: '大阪湾岸物流センター',
    customerName: '株式会社日通',
    managerName: '伊藤 三郎',
    projectStartDate: '2026/02/01',
    projectEndDate: '2026/11/30',
    raMeetingStatus: '未実施',
    status: 'REJECTED',
    statusDisplay: '却下'
  },
  {
    id: 'pj-006',
    projectCode: 'PJ-2026-00006',
    projectName: '仙台駅前再開発',
    customerName: '仙台都市開発株式会社',
    managerName: '渡辺 四郎',
    projectStartDate: '2026/07/01',
    projectEndDate: '2028/06/30',
    raMeetingStatus: '実施済',
    status: 'APPROVED',
    statusDisplay: '承認済'
  },
  {
    id: 'pj-007',
    projectCode: 'PJ-2026-00007',
    projectName: '広島平和公園周辺整備',
    customerName: '広島市',
    managerName: '山田 五郎',
    projectStartDate: '2026/08/01',
    projectEndDate: '2027/07/31',
    raMeetingStatus: '未実施',
    status: 'DELETE_WAITING',
    statusDisplay: '削除申請中'
  },
  {
    id: 'pj-008',
    projectCode: 'PJ-2026-00008',
    projectName: '松山工場拡張工事',
    customerName: '四国化工株式会社',
    managerName: '中村 六郎',
    projectStartDate: '2026/01/15',
    projectEndDate: '2026/10/15',
    raMeetingStatus: '実施済',
    status: 'COMPLETED',
    statusDisplay: '完了'
  }
]

// ==================== Mock Pagination Meta ====================

export const MOCK_PAGINATION_META: PaginationMeta = {
  totalItems: 8,
  totalPages: 1,
  currentPage: 1,
  pageSize: DEFAULT_PAGE_SIZE
}

// ==================== Mock API Error Responses ====================

export const MOCK_DATA_TABLE_ERRORS = {
  SORT_INVALID_FIELD: {
    code: 'ERR_INVALID_SORT_FIELD',
    message: '指定されたソート項目が存在しません。'
  },
  PAGINATION_LIMIT: {
    code: 'ERR_PAGINATION_LIMIT',
    message: '指定されたページサイズが有効ではありません。'
  },
  LOAD_FAILED: {
    code: 'ERR_LOAD_FAILED',
    message: 'データの取得に失敗しました。'
  }
} as const

// ==================== Mock Columns ====================

export const MOCK_DATA_TABLE_COLUMNS = [
  {
    key: 'projectCode',
    title: '工事コード',
    sortable: true,
    align: 'start' as const
  },
  {
    key: 'projectName',
    title: '工事名称',
    sortable: true,
    align: 'start' as const
  },
  {
    key: 'customerName',
    title: '客先',
    sortable: true,
    align: 'start' as const
  },
  {
    key: 'managerName',
    title: '工事責任者',
    sortable: true,
    align: 'start' as const
  },
  {
    key: 'period',
    title: '工事期間',
    sortable: true,
    align: 'start' as const
  },
  {
    key: 'raMeetingStatus',
    title: 'RAミーティング',
    sortable: true,
    align: 'center' as const
  },
  {
    key: 'status',
    title: 'ステータス',
    sortable: true,
    align: 'center' as const
  },
  {
    key: 'actions',
    title: '操作',
    sortable: false,
    align: 'center' as const
  }
] as const
