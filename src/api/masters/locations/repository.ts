/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { SearchLocationsRequestDTO, SearchLocationsResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockLocationsRepository from './mock-repository'

export interface LocationsRepository {
  searchLocations: (
    params: SearchLocationsRequestDTO,
    signal?: AbortSignal
  ) => Promise<SearchLocationsResponseDTO>
}

const createLocationsRepository = (): LocationsRepository => {
  const client = new BaseHttpClient()

  const searchLocations = async (
    params: SearchLocationsRequestDTO,
    signal?: AbortSignal
  ): Promise<SearchLocationsResponseDTO> => {
    const response = await client.request<SearchLocationsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_LOCATIONS,
      params,
      signal
    })

    return response.data
  }

  return { searchLocations }
}

export default isMockEnabled() ? createMockLocationsRepository : createLocationsRepository
