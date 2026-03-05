/**
 * UX-001: Status Color Helpers
 * Provides consistent color mapping for project statuses across the application
 */

export enum ProjectStatus {
  DRAFT = 'DRAFT',
  AWAITING_SUBMISSION = 'AWAITING_SUBMISSION',
  SUBMITTED = 'SUBMITTED',
  APPROVED = 'APPROVED',
  DELETE_WAITING = 'DELETE_WAITING',
  COMPLETED = 'COMPLETED',
  REJECTED = 'REJECTED',
  DELETED = 'DELETED'
}

/**
 * Get Vuetify color name for project status
 * @param status - Project status enum value
 * @returns Vuetify theme color name
 */
export const getProjectStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    DRAFT: 'status-draft',
    AWAITING_SUBMISSION: 'status-awaiting',
    SUBMITTED: 'status-submitted',
    APPROVED: 'status-approved',
    DELETE_WAITING: 'status-delete-waiting',
    COMPLETED: 'status-completed',
    REJECTED: 'status-rejected',
    DELETED: 'status-deleted'
  }
  return colorMap[status] || 'grey'
}

/**
 * Get CSS variable for project status
 * @param status - Project status enum value
 * @returns CSS variable string
 */
export const getProjectStatusCSSVar = (status: string): string => {
  const varMap: Record<string, string> = {
    DRAFT: 'var(--color-status-draft)',
    AWAITING_SUBMISSION: 'var(--color-status-awaiting)',
    SUBMITTED: 'var(--color-status-submitted)',
    APPROVED: 'var(--color-status-approved)',
    DELETE_WAITING: 'var(--color-status-delete-waiting)',
    COMPLETED: 'var(--color-status-completed)',
    REJECTED: 'var(--color-status-rejected)',
    DELETED: 'var(--color-status-deleted)'
  }
  return varMap[status] || 'var(--color-text-secondary)'
}

/**
 * Get Japanese label for project status
 * @param status - Project status enum value
 * @returns Japanese status label
 */
export const getProjectStatusLabel = (status: string): string => {
  const labelMap: Record<string, string> = {
    DRAFT: '一時保存中',
    AWAITING_SUBMISSION: '申請待ち中',
    SUBMITTED: '申請中',
    APPROVED: '承認後',
    DELETE_WAITING: '削除申請中',
    COMPLETED: '完了',
    REJECTED: '却下',
    DELETED: '削除済'
  }
  return labelMap[status] || status
}

/**
 * Get text color (dark/light) based on background color
 * @param status - Project status enum value
 * @returns 'white' or 'black' for text contrast
 */
export const getProjectStatusTextColor = (status: string): string => {
  // Light backgrounds need dark text
  const lightBackgrounds = [
    'DRAFT',
    'AWAITING_SUBMISSION',
    'SUBMITTED',
    'APPROVED',
    'DELETE_WAITING',
    'REJECTED'
  ]
  return lightBackgrounds.includes(status) ? 'black' : 'white'
}

/**
 * Status color configuration for use in constants files
 */
export const PROJECT_STATUS_COLORS = {
  DRAFT: '#FCD34D',
  AWAITING_SUBMISSION: '#FB923C',
  SUBMITTED: '#34D399',
  APPROVED: '#FFFFFF',
  DELETE_WAITING: '#F87171',
  COMPLETED: '#9CA3AF',
  REJECTED: '#F472B6',
  DELETED: '#4B5563'
} as const

/**
 * Status labels configuration
 */
export const PROJECT_STATUS_LABELS = {
  DRAFT: '一時保存中',
  AWAITING_SUBMISSION: '申請待ち中',
  SUBMITTED: '申請中',
  APPROVED: '承認後',
  DELETE_WAITING: '削除申請中',
  COMPLETED: '完了',
  REJECTED: '却下',
  DELETED: '削除済'
} as const
