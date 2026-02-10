/**
 * UX-003: Loading State Presets
 * Common loading state configurations
 */

// Spinner Loader Presets
export interface SpinnerPreset {
  message?: string
  description?: string
  color?: string
  size?: 'small' | 'medium' | 'large'
  variant?: 'inline' | 'overlay' | 'fullscreen'
}

export const SPINNER_PRESETS: Record<string, SpinnerPreset> = {
  // Data loading
  LOADING_DATA: {
    message: 'データを読み込み中...',
    color: 'primary',
    size: 'medium',
    variant: 'inline'
  },

  // Saving
  SAVING: {
    message: '保存中...',
    description: 'しばらくお待ちください',
    color: 'primary',
    size: 'medium',
    variant: 'overlay'
  },

  // Deleting
  DELETING: {
    message: '削除中...',
    color: 'error',
    size: 'medium',
    variant: 'overlay'
  },

  // Submitting
  SUBMITTING: {
    message: '申請中...',
    description: '処理を実行しています',
    color: 'primary',
    size: 'medium',
    variant: 'overlay'
  },

  // Exporting
  EXPORTING: {
    message: 'エクスポート中...',
    description: 'ファイルを生成しています',
    color: 'primary',
    size: 'medium',
    variant: 'inline'
  },

  // Processing
  PROCESSING: {
    message: '処理中...',
    color: 'primary',
    size: 'large',
    variant: 'fullscreen'
  },

  // Searching
  SEARCHING: {
    message: '検索中...',
    color: 'primary',
    size: 'small',
    variant: 'inline'
  }
}

// Skeleton Loader Presets
export interface SkeletonPreset {
  type: 'table' | 'card' | 'list' | 'custom'
  rows?: number
  columns?: number
  columnWidths?: string[]
  lines?: number
  items?: number
  avatar?: boolean
  size?: 'small' | 'medium' | 'large'
}

export const SKELETON_PRESETS: Record<string, SkeletonPreset> = {
  // Project list table
  PROJECT_TABLE: {
    type: 'table',
    rows: 10,
    columns: 6,
    columnWidths: ['15%', '25%', '15%', '15%', '15%', '15%'],
    size: 'medium'
  },

  // User list table
  USER_TABLE: {
    type: 'table',
    rows: 8,
    columns: 5,
    columnWidths: ['20%', '25%', '20%', '20%', '15%'],
    size: 'medium'
  },

  // Approval queue table
  APPROVAL_TABLE: {
    type: 'table',
    rows: 5,
    columns: 4,
    columnWidths: ['25%', '30%', '20%', '25%'],
    size: 'medium'
  },

  // Project detail card
  PROJECT_CARD: {
    type: 'card',
    lines: 5,
    size: 'medium'
  },

  // User profile card
  USER_CARD: {
    type: 'card',
    lines: 4,
    size: 'medium'
  },

  // Notification list
  NOTIFICATION_LIST: {
    type: 'list',
    items: 5,
    avatar: true,
    size: 'medium'
  },

  // Comment list
  COMMENT_LIST: {
    type: 'list',
    items: 3,
    avatar: true,
    size: 'small'
  }
}

// Progress Loader Presets
export interface ProgressPreset {
  title?: string
  message?: string
  color?: string
  showPercentage?: boolean
  striped?: boolean
  size?: 'small' | 'medium' | 'large'
}

export const PROGRESS_PRESETS: Record<string, ProgressPreset> = {
  // File upload
  FILE_UPLOAD: {
    title: 'ファイルをアップロード中...',
    color: 'primary',
    showPercentage: true,
    striped: false,
    size: 'medium'
  },

  // Excel export
  EXCEL_EXPORT: {
    title: 'Excelファイルを生成中...',
    message: 'しばらくお待ちください',
    color: 'success',
    showPercentage: true,
    striped: false,
    size: 'medium'
  },

  // PDF export
  PDF_EXPORT: {
    title: 'PDFファイルを生成中...',
    color: 'error',
    showPercentage: true,
    striped: false,
    size: 'medium'
  },

  // Bulk import
  BULK_IMPORT: {
    title: '一括インポート中...',
    message: 'データを処理しています',
    color: 'primary',
    showPercentage: true,
    striped: true,
    size: 'large'
  },

  // Data sync
  DATA_SYNC: {
    title: 'データを同期中...',
    color: 'info',
    showPercentage: false,
    striped: true,
    size: 'medium'
  }
}

/**
 * Get spinner preset configuration
 */
export const getSpinnerPreset = (presetKey: string): SpinnerPreset => {
  return SPINNER_PRESETS[presetKey] || SPINNER_PRESETS.LOADING_DATA!
}

/**
 * Get skeleton preset configuration
 */
export const getSkeletonPreset = (presetKey: string): SkeletonPreset => {
  return SKELETON_PRESETS[presetKey] || SKELETON_PRESETS.PROJECT_TABLE!
}

/**
 * Get progress preset configuration
 */
export const getProgressPreset = (presetKey: string): ProgressPreset => {
  return PROGRESS_PRESETS[presetKey] || PROGRESS_PRESETS.FILE_UPLOAD!
}
