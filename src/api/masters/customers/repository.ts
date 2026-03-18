/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { SearchCustomersRequestDTO, SearchCustomersResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockCustomersRepository from './mock-repository'

export interface CustomersRepository {
  searchCustomers: (
    params: SearchCustomersRequestDTO,
    signal?: AbortSignal
  ) => Promise<SearchCustomersResponseDTO>
}

const createCustomersRepository = (): CustomersRepository => {
  const client = new BaseHttpClient()

  const searchCustomers = async (
    params: SearchCustomersRequestDTO,
    signal?: AbortSignal
  ): Promise<SearchCustomersResponseDTO> => {
    const response = await client.request<SearchCustomersResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_CUSTOMERS,
      params,
      signal
    })

    return response.data
  }

  return { searchCustomers }
}

export default isMockEnabled() ? createMockCustomersRepository : createCustomersRepository
