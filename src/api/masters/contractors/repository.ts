import { isMockEnabled } from '@/common/utils/mock'
import createMockContractorsRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { SearchContractorsRequestDTO, SearchContractorsResponseDTO } from './types'

export interface ContractorsRepository {
  searchContractors: (params: SearchContractorsRequestDTO) => Promise<SearchContractorsResponseDTO>
}

const createContractorsRepository = (): ContractorsRepository => {
  const client = new BaseHttpClient()

  const searchContractors = async (
    params: SearchContractorsRequestDTO
  ): Promise<SearchContractorsResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().searchContractors(params)

    const response = await client.request<SearchContractorsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_CONTRACTORS,
      params
    })
    return response.data
  }

  return { searchContractors }
}

export default isMockEnabled() ? createMockContractorsRepository : createContractorsRepository
