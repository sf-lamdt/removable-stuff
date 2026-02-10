/**
 * UI-018: Project Detail View
 * Constants and configurations
 */

import type { ProjectStatus } from '../entities/entities'

// Project status labels and colors (UX-001)
export const PROJECT_STATUS: Record<
  ProjectStatus,
  { value: ProjectStatus; label: string; color: string }
> = {
  DRAFT: {
    value: 'DRAFT',
    label: '一時保存',
    color: 'status-draft' // UX-001: Yellow #FCD34D
  },
  AWAITING_SUBMISSION: {
    value: 'AWAITING_SUBMISSION',
    label: '申請待ち中',
    color: 'status-awaiting' // UX-001: Orange #FB923C
  },
  SUBMITTED: {
    value: 'SUBMITTED',
    label: '申請中',
    color: 'status-submitted' // UX-001: Green #34D399
  },
  APPROVED: {
    value: 'APPROVED',
    label: '承認済',
    color: 'success' // UX-001: Success Green #059669
  },
  REJECTED: {
    value: 'REJECTED',
    label: '却下',
    color: 'status-rejected' // UX-001: Pink #F472B6
  },
  DELETE_WAITING: {
    value: 'DELETE_WAITING',
    label: '削除申請中',
    color: 'status-delete-waiting' // UX-001: Red #F87171
  },
  COMPLETED: {
    value: 'COMPLETED',
    label: '完了',
    color: 'status-completed' // UX-001: Gray #9CA3AF
  },
  DELETED: {
    value: 'DELETED',
    label: '削除済',
    color: 'status-deleted' // UX-001: Dark Gray #4B5563
  }
}

// Action permissions by status
export interface ActionPermissions {
  canEdit: boolean
  canDelete: boolean
  canSubmit: boolean
  canCreateVersion: boolean
  canComplete: boolean
  isLocked: boolean
}

export const getActionPermissions = (
  status: ProjectStatus,
  isGA: boolean = false
): ActionPermissions => {
  // GA (General Affairs) has very restricted permissions in project detail
  if (isGA) {
    return {
      canEdit: false,
      canDelete: false,
      canSubmit: false,
      canCreateVersion: false,
      canComplete: false,
      isLocked: true // GA cannot edit project data
    }
  }

  switch (status) {
    case 'DRAFT':
      // DRAFT: 編集, 削除 (hard delete)
      return {
        canEdit: true,
        canDelete: true,
        canSubmit: false,
        canCreateVersion: false,
        canComplete: false,
        isLocked: false
      }
    case 'AWAITING_SUBMISSION':
      // AWAITING_SUBMISSION: 編集, 削除申請, 申請
      return {
        canEdit: true,
        canDelete: true, // Delete request, not hard delete
        canSubmit: true,
        canCreateVersion: false,
        canComplete: false,
        isLocked: false
      }
    case 'SUBMITTED':
      // SUBMITTED: View only (locked)
      return {
        canEdit: false,
        canDelete: false,
        canSubmit: false,
        canCreateVersion: false,
        canComplete: false,
        isLocked: true
      }
    case 'APPROVED':
      // APPROVED: 編集 (new version), 削除申請, 完了登録
      return {
        canEdit: true, // Edit creates new version
        canDelete: true, // Delete request
        canSubmit: false,
        canCreateVersion: true,
        canComplete: true,
        isLocked: false
      }
    case 'REJECTED':
      return {
        canEdit: true,
        canDelete: true,
        canSubmit: false,
        canCreateVersion: false,
        canComplete: false,
        isLocked: false
      }
    case 'DELETE_WAITING':
      // DELETE_WAITING: View only + Approval actions (承認/却下) for authorized approvers
      return {
        canEdit: false,
        canDelete: false,
        canSubmit: false,
        canCreateVersion: false,
        canComplete: false,
        isLocked: true
      }
    case 'COMPLETED':
      // COMPLETED: View only (terminal)
      return {
        canEdit: false,
        canDelete: false,
        canSubmit: false,
        canCreateVersion: false,
        canComplete: false,
        isLocked: true
      }
    case 'DELETED':
      // DELETED: View only (Admin only)
      return {
        canEdit: false,
        canDelete: false,
        canSubmit: false,
        canCreateVersion: false,
        canComplete: false,
        isLocked: true
      }
  }
}

// Helper: Get status label
export const getStatusLabel = (status: ProjectStatus): string => {
  return PROJECT_STATUS[status]?.label || status
}

// Helper: Get status color
export const getStatusColor = (status: ProjectStatus): string => {
  return PROJECT_STATUS[status]?.color || 'grey'
}

// Helper: Format file size
export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

// Re-export formatCurrency from common helpers for backward compatibility
export { formatCurrency } from '@/common/helpers/helpers'
