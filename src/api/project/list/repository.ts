/**
 * REPOSITORY
 *
 * Returns domain entities (ProjectListResponse) from DTO.
 * Note: For module-specific types, use usecase for mapping.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { ProjectListRequestDTO, ProjectListResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockProjectListRepository from './mock-repository'

function buildQueryParams(params: ProjectListRequestDTO): Record<string, string> {
  const queryParams: Record<string, string> = {}

  // Paging
  queryParams.page = params.page.toString()
  queryParams.limit = params.limit.toString()

  // Sorting
  if (params.sortBy) queryParams.sortBy = params.sortBy
  if (params.sortOrder) queryParams.sortOrder = params.sortOrder

  // Filters
  const { filters } = params
  if (filters.projectCode) queryParams.projectCode = filters.projectCode
  if (filters.projectName) queryParams.projectName = filters.projectName
  if (filters.customer && filters.customer !== 'すべて') queryParams.customer = filters.customer

  if (filters.status) {
    if (Array.isArray(filters.status)) {
      const filtered = filters.status.filter((s) => s !== 'すべて')
      if (filtered.length > 0) queryParams.status = filtered.join(',')
    } else if (filters.status !== 'すべて') {
      queryParams.status = filters.status
    }
  }

  if (filters.division && filters.division !== 'ALL') queryParams.division = filters.division
  if (filters.department && filters.department !== 'ALL')
    queryParams.department = filters.department
  if (filters.section && filters.section !== 'ALL') queryParams.section = filters.section
  if (filters.manager) queryParams.manager = filters.manager
  if (filters.cpic) queryParams.cpic = filters.cpic

  // Date range filters
  if (filters.workStartDateFrom) queryParams.workStartDateFrom = filters.workStartDateFrom
  if (filters.workStartDateTo) queryParams.workStartDateTo = filters.workStartDateTo
  if (filters.workPeriodFrom) queryParams.workPeriodFrom = filters.workPeriodFrom
  if (filters.workPeriodTo) queryParams.workPeriodTo = filters.workPeriodTo
  if (filters.submittedDateStart) queryParams.submittedDateStart = filters.submittedDateStart
  if (filters.submittedDateEnd) queryParams.submittedDateEnd = filters.submittedDateEnd

  // Advanced conditions
  if (params.searchMode === 'advanced' && params.conditions && params.conditions.length > 0) {
    queryParams.searchMode = 'advanced'
    queryParams.conditions = JSON.stringify(params.conditions)
  }

  return queryParams
}

export interface ProjectListRepository {
  fetchProjects: (
    params: ProjectListRequestDTO,
    signal?: AbortSignal
  ) => Promise<ProjectListResponseDTO>
}

const createProjectListRepository = (): ProjectListRepository => {
  const client = new BaseHttpClient()

  const fetchProjects = async (
    params: ProjectListRequestDTO,
    signal?: AbortSignal
  ): Promise<ProjectListResponseDTO> => {
    const response = await client.request<ProjectListResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.PROJECT_LIST,
      params: buildQueryParams(params),
      signal
    })

    return response.data
  }

  return { fetchProjects }
}

export default isMockEnabled() ? createMockProjectListRepository : createProjectListRepository
