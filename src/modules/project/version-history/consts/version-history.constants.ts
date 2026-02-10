/**
 * UI-021: Version History
 * Constants
 */

import type { VersionItem } from '../entities/entities'

// Table headers
export const VERSION_TABLE_HEADERS = [
  { title: 'Version', key: 'version', width: '80px' },
  { title: '作成日', key: 'createdAt', width: '150px' },
  { title: '承認日', key: 'approvedAt', width: '150px' },
  { title: '担当者', key: 'pic', width: '120px' },
  { title: '工事責任者', key: 'constructionManager', width: '120px' },
  { title: '承認者', key: 'approvers', width: '250px' },
  { title: 'ステータス', key: 'status', width: '100px' },
  { title: '操作 ', key: 'actions', width: '120px', sortable: false }
]

// Status labels
export const STATUS_LABELS: Record<string, string> = {
  DRAFT: '下書き',
  AWAITING_SUBMISSION: '申請待ち',
  APPROVED: '承認済み',
  REJECTED: '却下',
  COMPLETED: '完了'
}

// Status colors
export const STATUS_COLORS: Record<string, string> = {
  DRAFT: 'grey',
  AWAITING_SUBMISSION: 'grey-darken-1',
  APPROVED: 'black',
  REJECTED: 'grey-lighten-1',
  COMPLETED: 'black'
}

// Mock version data
export const MOCK_VERSIONS: VersionItem[] = [
  {
    version: 3,
    createdAt: new Date('2025-12-20'),
    approvedAt: new Date('2025-12-22'),
    pic: '営業太郎',
    constructionManager: '工事太郎',
    approvers: ['工事太郎', '部門花子', '本部次郎'],
    status: 'APPROVED'
  },
  {
    version: 2,
    createdAt: new Date('2025-12-15'),
    approvedAt: new Date('2025-12-18'),
    pic: '営業太郎',
    constructionManager: '工事太郎',
    approvers: ['工事太郎', '部門花子'],
    status: 'APPROVED'
  },
  {
    version: 1,
    createdAt: new Date('2025-12-01'),
    approvedAt: new Date('2025-12-05'),
    pic: '営業太郎',
    constructionManager: '工事太郎',
    approvers: ['工事太郎'],
    status: 'COMPLETED'
  }
]
