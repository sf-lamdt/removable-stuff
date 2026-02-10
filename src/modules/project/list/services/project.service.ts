import axios from 'axios'
import type { ProjectItem, SearchFilters } from '../entities/entities'
import type { SearchCondition } from '../entities/search.entities'

export interface ProjectListResponse {
  success: boolean
  data: {
    items: ProjectItem[]
    pagination: {
      totalItems: number
      totalPages: number
      currentPage: number
      itemsPerPage: number
    }
  }
}

export class ProjectService {
  private static readonly BASE_URL = '/api/v1/projects'

  /**
   * Fetches projects with filtering, sorting, and pagination.
   */
  static async getProjects(params: {
    page: number
    limit: number
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
    filters: SearchFilters
    searchMode: 'simple' | 'advanced'
    conditions?: SearchCondition[]
  }): Promise<ProjectListResponse> {
    const queryParams = new URLSearchParams()

    // Paging
    queryParams.append('page', params.page.toString())
    queryParams.append('limit', params.limit.toString())

    // Sorting
    if (params.sortBy) queryParams.append('sortBy', params.sortBy)
    if (params.sortOrder) queryParams.append('sortOrder', params.sortOrder)

    // Filters
    const { filters } = params
    if (filters.projectCode) queryParams.append('projectCode', filters.projectCode)
    if (filters.projectName) queryParams.append('projectName', filters.projectName)
    if (filters.customer && filters.customer !== 'すべて') queryParams.append('customer', filters.customer)
    
    if (filters.status) {
      if (Array.isArray(filters.status)) {
        filters.status.forEach(s => {
          if (s !== 'すべて') queryParams.append('status', s)
        })
      } else if (filters.status !== 'すべて') {
        queryParams.append('status', filters.status)
      }
    }

    if (filters.division && filters.division !== 'ALL') queryParams.append('division', filters.division)
    if (filters.department && filters.department !== 'ALL') queryParams.append('department', filters.department)
    if (filters.section && filters.section !== 'ALL') queryParams.append('section', filters.section)
    if (filters.manager) queryParams.append('manager', filters.manager)
    if (filters.cpic) queryParams.append('cpic', filters.cpic)

    // Date range filters
    if (filters.workStartDateFrom) queryParams.append('workStartDateFrom', filters.workStartDateFrom)
    if (filters.workStartDateTo) queryParams.append('workStartDateTo', filters.workStartDateTo)
    if (filters.workPeriodFrom) queryParams.append('workPeriodFrom', filters.workPeriodFrom)
    if (filters.workPeriodTo) queryParams.append('workPeriodTo', filters.workPeriodTo)
    if (filters.submittedDateStart) queryParams.append('submittedDateStart', filters.submittedDateStart)
    if (filters.submittedDateEnd) queryParams.append('submittedDateEnd', filters.submittedDateEnd)

    // Advanced conditions
    if (params.searchMode === 'advanced' && params.conditions && params.conditions.length > 0) {
      queryParams.append('searchMode', 'advanced')
      // Map frontend conditions to backend condition join logic if needed
      // Currently design doc suggests passing conditions as JSON for simplicity if using GET
      queryParams.append('conditions', JSON.stringify(params.conditions))
    }

    const response = await axios.get<ProjectListResponse>(this.BASE_URL, {
      params: queryParams
    })

    return response.data
  }
}
