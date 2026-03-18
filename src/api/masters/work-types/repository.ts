/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetWorkTypesResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockWorkTypesRepository from './mock-repository'

export interface WorkTypesRepository {
  getWorkTypes: (signal?: AbortSignal) => Promise<GetWorkTypesResponseDTO>
}

const createWorkTypesRepository = (): WorkTypesRepository => {
  const client = new BaseHttpClient()

  const getWorkTypes = async (signal?: AbortSignal): Promise<GetWorkTypesResponseDTO> => {
    const response = await client.request<GetWorkTypesResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_WORK_TYPES,
      signal
    })

    return response.data
  }

  return { getWorkTypes }
}

export default isMockEnabled() ? createMockWorkTypesRepository : createWorkTypesRepository
