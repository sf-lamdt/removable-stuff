/**
 * Own Approval History - Constants
 */
import type { ApprovalDecision } from '../entities/entities'
import type { ProjectStatus } from '../../../project/detail/entities/entities'

export const DECISION_OPTIONS = [
  { title: 'すべて', value: 'ALL' },
  { title: '承認', value: 'APPROVED' },
  { title: '却下', value: 'REJECTED' }
]

export const STATUS_OPTIONS = [
  { title: 'すべて', value: 'ALL' },
  { title: '申請待ち', value: 'AWAITING_SUBMISSION' },
  { title: '申請中', value: 'SUBMITTED' },
  { title: '承認済み', value: 'APPROVED' },
  { title: '却下', value: 'REJECTED' },
  { title: '完了', value: 'COMPLETED' }
]

export const DECISION_COLORS: Record<ApprovalDecision, string> = {
  APPROVED: 'success',
  REJECTED: 'error'
}

export const DECISION_LABELS: Record<ApprovalDecision, string> = {
  APPROVED: '承認',
  REJECTED: '却下'
}

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  DRAFT: '下書き',
  AWAITING_SUBMISSION: '申請待ち',
  SUBMITTED: '申請中',
  APPROVED: '承認済み',
  REJECTED: '却下',
  DELETE_WAITING: '削除申請中',
  COMPLETED: '完了',
  DELETED: '削除済'
}

export const PROJECT_STATUS_COLORS: Record<ProjectStatus, string> = {
  DRAFT: 'grey',
  AWAITING_SUBMISSION: 'orange',
  SUBMITTED: 'info',
  APPROVED: 'success',
  REJECTED: 'error',
  DELETE_WAITING: 'error',
  COMPLETED: 'success',
  DELETED: 'grey-darken-2'
}
