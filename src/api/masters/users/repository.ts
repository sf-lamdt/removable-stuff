/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { SearchUsersRequestDTO, SearchUsersResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockMasterUsersRepository from './mock-repository'

export interface MasterUsersRepository {
  searchUsers: (
    params: SearchUsersRequestDTO,
    signal?: AbortSignal
  ) => Promise<SearchUsersResponseDTO>
}

const createMasterUsersRepository = (): MasterUsersRepository => {
  const client = new BaseHttpClient()

  const searchUsers = async (
    params: SearchUsersRequestDTO,
    signal?: AbortSignal
  ): Promise<SearchUsersResponseDTO> => {
    const response = await client.request<SearchUsersResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_USERS,
      params,
      signal
    })

    return response.data
  }

  return { searchUsers }
}

export default isMockEnabled() ? createMockMasterUsersRepository : createMasterUsersRepository
