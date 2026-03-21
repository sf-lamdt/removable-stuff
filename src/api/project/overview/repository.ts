import { isMockEnabled } from '@/common/utils/mock'
import createMockProjectOverviewRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetProjectOverviewResponseDTO } from './types'

export interface ProjectOverviewRepository {
  getOverview: (id: string) => Promise<GetProjectOverviewResponseDTO>
}

const createProjectOverviewRepository = (): ProjectOverviewRepository => {
  const client = new BaseHttpClient()

  const getOverview = async (id: string): Promise<GetProjectOverviewResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().getOverview(id)

    const response = await client.request<GetProjectOverviewResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.PROJECT_OVERVIEW.replace(':id', id)
    })
    return response.data
  }

  return { getOverview }
}

export default isMockEnabled() ? createMockProjectOverviewRepository : createProjectOverviewRepository
