/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { SearchContractorsRequestDTO, SearchContractorsResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockContractorsRepository from './mock-repository'

export interface ContractorsRepository {
  searchContractors: (
    params: SearchContractorsRequestDTO,
    signal?: AbortSignal
  ) => Promise<SearchContractorsResponseDTO>
}

const createContractorsRepository = (): ContractorsRepository => {
  const client = new BaseHttpClient()

  const searchContractors = async (
    params: SearchContractorsRequestDTO,
    signal?: AbortSignal
  ): Promise<SearchContractorsResponseDTO> => {
    const response = await client.request<SearchContractorsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_CONTRACTORS,
      params,
      signal
    })

    return response.data
  }

  return { searchContractors }
}

export default isMockEnabled() ? createMockContractorsRepository : createContractorsRepository
