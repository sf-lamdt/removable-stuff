/**
 * DATA TABLE CONSTANTS (P-08-06)
 *
 * Constants for the shared data table pattern.
 */

// ==================== Page Size ====================

export const PAGE_SIZE_OPTIONS = [
  { label: '10件/ページ', value: 10 },
  { label: '25件/ページ', value: 25 },
  { label: '50件/ページ', value: 50 },
  { label: '100件/ページ', value: 100 }
] as const

export const DEFAULT_PAGE_SIZE = 25

// ==================== Pagination Labels ====================

export const PAGINATION_LABELS = {
  prev: '前へ',
  next: '次へ',
  page: '',
  totalItems: '検索結果'
} as const

// ==================== Empty State ====================

export const EMPTY_STATE_MESSAGES = {
  noResults: '該当するデータがありません。',
  loadingFailed: 'データの取得に失敗しました。',
  retry: '再読み込み'
} as const

// ==================== Loading ====================

export const LOADING_PLACEHOLDER_ROWS = 5

// ==================== Status Badge Colors ====================

export const STATUS_BADGE_COLORS: Record<string, { color: string; backgroundColor: string }> = {
  DRAFT: { color: '#6B7280', backgroundColor: '#F3F4F6' },
  AWAITING_SUBMISSION: { color: '#2563EB', backgroundColor: '#DBEAFE' },
  SUBMITTED: { color: '#D97706', backgroundColor: '#FEF3C7' },
  APPROVED: { color: '#059669', backgroundColor: '#D1FAE5' },
  REJECTED: { color: '#DC2626', backgroundColor: '#FEE2E2' },
  COMPLETED: { color: '#0D9488', backgroundColor: '#CCFBF1' },
  DELETED: { color: '#4B5563', backgroundColor: '#E5E7EB' },
  DELETE_WAITING: { color: '#EA580C', backgroundColor: '#FFEDD5' }
} as const

export const STATUS_BADGE_LABELS: Record<string, string> = {
  DRAFT: '下書き',
  AWAITING_SUBMISSION: '申請待ち',
  SUBMITTED: '承認待ち',
  APPROVED: '承認済',
  REJECTED: '却下',
  COMPLETED: '完了',
  DELETED: '削除',
  DELETE_WAITING: '削除待ち'
} as const

// ==================== Sort Icons ====================

export const SORT_ICONS = {
  unsorted: 'mdi-unfold-more-horizontal',
  asc: 'mdi-arrow-up',
  desc: 'mdi-arrow-down'
} as const

// ==================== API Error Codes ====================

export const DATA_TABLE_ERROR_CODES = {
  ERR_INVALID_SORT_FIELD: 'ERR_INVALID_SORT_FIELD',
  ERR_PAGINATION_LIMIT: 'ERR_PAGINATION_LIMIT'
} as const
