/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

export interface ProjectListRequestDTO {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  filters: SearchFilters
  searchMode: 'simple' | 'advanced'
  conditions?: SearchCondition[]
}

// Alias for backward compatibility
export type FetchProjectsParams = ProjectListRequestDTO

// ==================== Search Types ====================

export type SearchProperty =
  | 'projectCode'
  | 'projectName'
  | 'customer'
  | 'status'
  | 'startDate'
  | 'endDate'
  | 'submittedDate'
  | 'constructionManager'
  | 'cpic'
  | 'division'
  | 'department'
  | 'section'

export type SearchOperator = 'EQUALS' | 'LIKE' | 'IN' | 'BETWEEN' | 'GREATER_THAN' | 'LESS_THAN'

export type SearchZone = 'and' | 'or' | 'input'

export interface SearchCondition {
  id: string
  property: SearchProperty
  label: string
  value: any
  operator: SearchOperator
  zone: SearchZone
}

export interface SearchFilters {
  projectCode: string
  projectName: string
  customer: string
  status: string | string[]
  workStartDateFrom: string
  workStartDateTo: string
  workPeriodFrom: string
  workPeriodTo: string
  submittedDateStart: string
  submittedDateEnd: string
  manager: string | undefined
  cpic: string | undefined
  division: string
  department: string
  section: string
}

// ==================== DTOs ====================

export interface ProjectItemDTO {
  code: string
  name: string
  customer: string
  manager: string
  period: string
  status: string
  cpic?: string
  division?: string
  department?: string
  section?: string
  cm?: string
  salesPerson?: string
  contractAmount?: string | number
  version?: string
  taskCount?: number
  raMethod?: string
  hazardCount?: number
  raMeetingStatus?: string
  factoryName?: string
  vendorName?: string
  supervisorPhone?: string
  contactName?: string
  contactPhone?: string
  stepProgress?: {
    step1: boolean
    step2: boolean
    step3: boolean
    step4: boolean
    step5: boolean
  }
  versionHistory?: Array<{
    version: string
    status: string
    date: string
    isCurrent?: boolean
  }>
}

export interface ProjectListResponseDTO {
  items: ProjectItemDTO[]
  pagination: {
    totalItems: number
    totalPages: number
    currentPage: number
    itemsPerPage: number
  }
}
