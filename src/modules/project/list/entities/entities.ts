/**
 * Domain entities for SC-03-01 Project Search & List
 *
 * ProjectItem: Domain type mapped from API-03-01 ProjectListItemDTO.
 * SearchFilters: Filter shape emitted by P-03-01 → mapped to API-03-01 params.
 */

// ==================== Domain Result Types ====================

/** Domain project item — mapped from API-03-01 DTO in usecase */
export interface ProjectItem {
  projectId: string
  projectCode: string
  projectName: string
  status: string
  statusDisplay: string          // mapped from DTO.statusLabel
  customerName: string
  cmName: string
  cpicName: string | null
  salesCode: string
  projectStartDate: string | null
  projectEndDate: string | null
  createdAt: string
  updatedAt: string
  canCopy: boolean
  canDelete: boolean
}

/** Search filters shape from P-03-01 @search emit → mapped to API-03-01 params */
export interface SearchFilters {
  keyword?: string              // full-text search
  projectCode?: string          // partial match
  projectName?: string          // partial match
  status?: string               // single or comma-separated
  customerName?: string         // partial match
  cmId?: string                 // FK filter
  cpicId?: string               // FK filter
  salesCode?: string            // FK filter
  startDateFrom?: string        // YYYY-MM-DD
  startDateTo?: string          // YYYY-MM-DD
  endDateFrom?: string          // YYYY-MM-DD
  endDateTo?: string            // YYYY-MM-DD
  createdDateFrom?: string      // YYYY-MM-DD
  createdDateTo?: string        // YYYY-MM-DD
}

/** Pagination meta from API-03-01 response */
export interface ProjectListPagination {
  totalItems: number
  totalPages: number
  page: number
  pageSize: number
}

/** Combined usecase result */
export interface ProjectListResult {
  items: ProjectItem[]
  pagination: ProjectListPagination
}
