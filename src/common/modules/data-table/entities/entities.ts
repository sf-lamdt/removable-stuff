/**
 * DATA TABLE ENTITIES (P-08-06)
 *
 * Domain types for the shared data table pattern.
 * Used in 20+ screens: SC-03-01, SC-04-01, SC-05-01, SC-05-05, SC-07-01, etc.
 */

// ==================== Sort ====================

export type SortOrder = 'asc' | 'desc' | null

export interface SortState {
  /** API sort_by field name */
  key: string
  order: SortOrder
}

// ==================== Pagination ====================

export interface PaginationMeta {
  totalItems: number
  totalPages: number
  currentPage: number
  pageSize: number
}

export interface PageSizeOption {
  label: string
  value: number
}

// ==================== Status Badge ====================

export type StatusCode =
  | 'DRAFT'
  | 'AWAITING_SUBMISSION'
  | 'SUBMITTED'
  | 'APPROVED'
  | 'REJECTED'
  | 'COMPLETED'
  | 'DELETED'
  | 'DELETE_WAITING'

export interface StatusBadge {
  code: StatusCode
  label: string
  color: string
  backgroundColor: string
}

// ==================== Table Column ====================

export interface TableColumn {
  /** Unique key for the column */
  key: string
  /** Column header text (JP) */
  title: string
  /** Whether column is sortable */
  sortable?: boolean
  /** Text alignment */
  align?: 'start' | 'center' | 'end'
  /** Column width (optional) */
  width?: string | number
  /** Custom cell renderer key */
  cellRenderer?: 'status-badge' | 'action-buttons' | 'checkbox' | 'text'
}

// ==================== Table Items ====================

/** Generic row item — consumer screens define their own extending types */
export interface TableRowItem {
  /** Unique row identifier */
  id: string
  [key: string]: unknown
}

// ==================== Data Table Configuration ====================

export interface DataTableConfig {
  /** Page size options */
  pageSizeOptions?: PageSizeOption[]
  /** Default page size */
  defaultPageSize?: number
  /** Default sort state */
  defaultSort?: SortState
  /** Show row checkboxes for batch selection */
  showCheckboxes?: boolean
  /** Row click enabled (navigate to detail) */
  rowClickEnabled?: boolean
  /** Current page on mount */
  initialPage?: number
}

// ==================== Generic Paginated List Result ====================

export interface PaginatedListResult<T extends TableRowItem = TableRowItem> {
  items: T[]
  pagination: PaginationMeta
}

// ==================== Sort Error ====================

export interface SortError {
  code: 'ERR_INVALID_SORT_FIELD'
  message: string
}

// ==================== Pagination Error ====================

export interface PaginationError {
  code: 'ERR_PAGINATION_LIMIT'
  message: string
}
