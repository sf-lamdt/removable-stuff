import { isMockEnabled } from '@/common/utils/mock'
import createMockLocationsRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { SearchLocationsRequestDTO, SearchLocationsResponseDTO } from './types'

export interface LocationsRepository {
  searchLocations: (params: SearchLocationsRequestDTO) => Promise<SearchLocationsResponseDTO>
}

const createLocationsRepository = (): LocationsRepository => {
  const client = new BaseHttpClient()

  const searchLocations = async (
    params: SearchLocationsRequestDTO
  ): Promise<SearchLocationsResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().searchLocations(params)

    const response = await client.request<SearchLocationsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_LOCATIONS,
      params
    })
    return response.data
  }

  return { searchLocations }
}

export default isMockEnabled() ? createMockLocationsRepository : createLocationsRepository
