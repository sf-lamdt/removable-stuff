/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { ProjectOverviewResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockProjectOverviewRepository from './mock-repository'

export interface ProjectOverviewRepository {
  getOverview: (id: string, signal?: AbortSignal) => Promise<ProjectOverviewResponseDTO>
}

const createProjectOverviewRepository = (): ProjectOverviewRepository => {
  const client = new BaseHttpClient()

  const getOverview = async (
    id: string,
    signal?: AbortSignal
  ): Promise<ProjectOverviewResponseDTO> => {
    const response = await client.request<ProjectOverviewResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.PROJECT_OVERVIEW.replace(':id', id),
      signal
    })

    return response.data
  }

  return { getOverview }
}

export default isMockEnabled() ? createMockProjectOverviewRepository : createProjectOverviewRepository
