/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetHazardsRequestDTO, GetHazardsResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockHazardsRepository from './mock-repository'

export interface HazardsRepository {
  getHazards: (
    params?: GetHazardsRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetHazardsResponseDTO>
}

const createHazardsRepository = (): HazardsRepository => {
  const client = new BaseHttpClient()

  const getHazards = async (
    params?: GetHazardsRequestDTO,
    signal?: AbortSignal
  ): Promise<GetHazardsResponseDTO> => {
    const response = await client.request<GetHazardsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_HAZARDS,
      params,
      signal
    })

    return response.data
  }

  return { getHazards }
}

export default isMockEnabled() ? createMockHazardsRepository : createHazardsRepository
