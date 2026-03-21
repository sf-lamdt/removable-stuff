/**
 * UI-017: Submit Confirmation
 * Constants and configurations
 */

import type { RAMeetingStatus, ApprovalStep } from '../entities/entities'

// RA Meeting status options
export const RA_MEETING_STATUS: Record<
  RAMeetingStatus,
  { value: RAMeetingStatus; label: string; color: string }
> = {
  NOT_CONDUCTED: {
    value: 'NOT_CONDUCTED',
    label: '未実施',
    color: 'warning'
  },
  CONDUCTED: {
    value: 'CONDUCTED',
    label: '実施済み',
    color: 'success'
  }
}

// Step indicators for Submit Confirmation
export const SUBMIT_INDICATORS = [
  {
    step: 1,
    label: '工事基本',
    isActive: false,
    isCompleted: true,
    isAccessible: true
  },
  {
    step: 2,
    label: '作業日程',
    isActive: false,
    isCompleted: true,
    isAccessible: true
  },
  {
    step: 3,
    label: 'RA方式',
    isActive: false,
    isCompleted: true,
    isAccessible: true
  },
  {
    step: 4,
    label: 'RA前提条件',
    isActive: false,
    isCompleted: true,
    isAccessible: true
  },
  {
    step: 5,
    label: '危険源分析',
    isActive: true,
    isCompleted: false,
    isAccessible: true
  }
]

// Mock approval route (auto-generated from org hierarchy)
export const MOCK_APPROVAL_ROUTE: ApprovalStep[] = [
  {
    level: 1,
    position: '承認者',
    approverName: '佐藤次郎',
    approverId: 'user001',
    status: 'PENDING'
  },
  {
    level: 2,
    position: '代理承認者',
    approverName: '鈴木太郎',
    approverId: 'user002',
    status: 'PENDING'
  },
  {
    level: 3,
    position: '代理承認者',
    approverName: '田中一郎',
    approverId: 'user003',
    status: 'PENDING'
  }
]

// Validation constants
export const MAX_COMMENT_LENGTH = 500

// Helper: Get RA meeting status label
export const getRaMeetingStatusLabel = (status: RAMeetingStatus): string => {
  return RA_MEETING_STATUS[status]?.label || status
}

// Helper: Get RA meeting status color
export const getRaMeetingStatusColor = (status: RAMeetingStatus): string => {
  return RA_MEETING_STATUS[status]?.color || 'grey'
}

// Re-export formatCurrency from common helpers for backward compatibility
export { formatCurrency } from '@/common/helpers/helpers'
