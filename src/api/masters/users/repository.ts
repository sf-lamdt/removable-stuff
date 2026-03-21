import { isMockEnabled } from '@/common/utils/mock'
import createMockUsersRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { SearchUsersRequestDTO, SearchUsersResponseDTO } from './types'

export interface UsersRepository {
  searchUsers: (params: SearchUsersRequestDTO) => Promise<SearchUsersResponseDTO>
}

const createUsersRepository = (): UsersRepository => {
  const client = new BaseHttpClient()

  const searchUsers = async (
    params: SearchUsersRequestDTO
  ): Promise<SearchUsersResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().searchUsers(params)

    const response = await client.request<SearchUsersResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_USERS,
      params
    })
    return response.data
  }

  return { searchUsers }
}

export default isMockEnabled() ? createMockUsersRepository : createUsersRepository
