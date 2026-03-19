import { isMockEnabled } from '@/common/utils/mock'
import createMockWorkTypesRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetWorkTypesResponseDTO } from './types'

export interface WorkTypesRepository {
  getWorkTypes: () => Promise<GetWorkTypesResponseDTO>
}

const createWorkTypesRepository = (): WorkTypesRepository => {
  const client = new BaseHttpClient()

  const getWorkTypes = async (): Promise<GetWorkTypesResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().getWorkTypes()

    const response = await client.request<GetWorkTypesResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_WORK_TYPES
    })
    return response.data
  }

  return { getWorkTypes }
}

export default isMockEnabled() ? createMockWorkTypesRepository : createWorkTypesRepository
