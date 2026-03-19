import { isMockEnabled } from '@/common/utils/mock'
import createMockHazardsRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetHazardsRequestDTO, GetHazardsResponseDTO } from './types'

export interface HazardsRepository {
  getHazards: (params: GetHazardsRequestDTO) => Promise<GetHazardsResponseDTO>
}

const createHazardsRepository = (): HazardsRepository => {
  const client = new BaseHttpClient()

  const getHazards = async (
    params: GetHazardsRequestDTO
  ): Promise<GetHazardsResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().getHazards(params)

    const response = await client.request<GetHazardsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_HAZARDS,
      params
    })
    return response.data
  }

  return { getHazards }
}

export default isMockEnabled() ? createMockHazardsRepository : createHazardsRepository
