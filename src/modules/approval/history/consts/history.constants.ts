/**
 * UI-032: Approval History (v5.6)
 * Constants and mock data for two views
 */

import type { ApprovalHistoryRecord, OwnHistoryRecord } from '../entities/entities'

// Table headers for View A: Project-Specific History
export const APPROVAL_HISTORY_HEADERS = [
  { title: '段階', key: 'stage', width: '80px' },
  { title: '日時', key: 'dateTime', width: '180px' },
  { title: '承認者', key: 'approver', width: '200px' },
  { title: '決定', key: 'decision', width: '100px' },
  { title: 'コメント', key: 'comment', width: '300px' },
  { title: '代理', key: 'proxy', width: '120px' },
  { title: '次の操作 ', key: 'nextAction', width: '150px' }
]

// Table headers for View B: Approver's Own History
export const OWN_HISTORY_HEADERS = [
  { title: '工事コード', key: 'projectCode', sortable: true },
  { title: '工事名称', key: 'projectName', sortable: true },
  { title: '承認日時', key: 'approvalDate', sortable: true },
  { title: '判定', key: 'decision', sortable: true },
  { title: 'ステータス', key: 'projectStatus', sortable: true }
]

// Decision labels and colors
export const DECISION_LABELS: Record<string, string> = {
  APPROVED: '承認',
  REJECTED: '却下',
  PENDING: '保留中'
}

export const DECISION_COLORS: Record<string, string> = {
  APPROVED: 'success',
  REJECTED: 'error',
  PENDING: 'warning'
}

// Mock approval history data for View A
export const MOCK_APPROVAL_HISTORY: ApprovalHistoryRecord[] = [
  {
    stage: 1,
    dateTime: new Date('2025-12-10 14:30:00'),
    approverName: '工事太郎',
    approverRole: '工事責任者',
    decision: 'APPROVED',
    comment: '問題ありません。承認します。',
    proxy: null,
    nextAction: '第2承認へ'
  },
  {
    stage: 2,
    dateTime: new Date('2025-12-12 10:15:00'),
    approverName: '部門花子',
    approverRole: '部門長',
    decision: 'APPROVED',
    comment: 'リスク評価が適切です。承認します。',
    proxy: null,
    nextAction: '第3承認へ'
  },
  {
    stage: 3,
    dateTime: new Date('2025-12-15 16:45:00'),
    approverName: '本部次郎',
    approverRole: '代理承認者',
    decision: 'APPROVED',
    comment: '承認します。',
    proxy: '本部三郎（代理）',
    nextAction: '承認完了'
  }
]

// Mock own history data for View B
export const MOCK_OWN_HISTORY: OwnHistoryRecord[] = [
  {
    projectCode: '25-00001',
    projectName: 'ABC電気工事',
    approvalDate: new Date('2025-12-01 10:30:00'),
    decision: 'APPROVED',
    projectStatus: '完了'
  },
  {
    projectCode: '25-00002',
    projectName: 'XYZ配線工事',
    approvalDate: new Date('2025-12-03 14:15:00'),
    decision: 'REJECTED',
    projectStatus: '申請待ち中'
  },
  {
    projectCode: '25-00003',
    projectName: 'DEF設備工事',
    approvalDate: new Date('2025-12-05 09:45:00'),
    decision: 'APPROVED',
    projectStatus: '承認済み'
  },
  {
    projectCode: '25-00004',
    projectName: 'GHI保守工事',
    approvalDate: new Date('2025-12-08 16:20:00'),
    decision: 'APPROVED',
    projectStatus: '完了'
  },
  {
    projectCode: '25-00005',
    projectName: 'JKL改修工事',
    approvalDate: new Date('2025-12-10 11:00:00'),
    decision: 'APPROVED',
    projectStatus: '承認済み'
  }
]
