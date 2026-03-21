import { isMockEnabled } from '@/common/utils/mock'
import createMockCustomersRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { SearchCustomersRequestDTO, SearchCustomersResponseDTO } from './types'

export interface CustomersRepository {
  searchCustomers: (params: SearchCustomersRequestDTO) => Promise<SearchCustomersResponseDTO>
}

const createCustomersRepository = (): CustomersRepository => {
  const client = new BaseHttpClient()

  const searchCustomers = async (
    params: SearchCustomersRequestDTO
  ): Promise<SearchCustomersResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().searchCustomers(params)

    const response = await client.request<SearchCustomersResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_CUSTOMERS,
      params
    })
    return response.data
  }

  return { searchCustomers }
}

export default isMockEnabled() ? createMockCustomersRepository : createCustomersRepository
