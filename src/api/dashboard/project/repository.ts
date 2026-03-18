/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { ProjectDashboardRequestDTO, ProjectDashboardResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockProjectDashboardRepository from './mock-repository'

export interface ProjectDashboardRepository {
  getProjectDashboard: (
    params?: ProjectDashboardRequestDTO,
    signal?: AbortSignal
  ) => Promise<ProjectDashboardResponseDTO>
}

const createProjectDashboardRepository = (): ProjectDashboardRepository => {
  const client = new BaseHttpClient()

  const getProjectDashboard = async (
    params?: ProjectDashboardRequestDTO,
    signal?: AbortSignal
  ): Promise<ProjectDashboardResponseDTO> => {
    const response = await client.request<ProjectDashboardResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.DASHBOARD_PROJECTS,
      params,
      signal
    })

    return response.data
  }

  return { getProjectDashboard }
}

export default isMockEnabled() ? createMockProjectDashboardRepository : createProjectDashboardRepository
