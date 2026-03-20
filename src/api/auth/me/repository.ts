import { isMockEnabled } from '@/common/utils/mock'
import createMockCurrentUserRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetCurrentUserResponseDTO } from './types'

export interface CurrentUserRepository {
  getCurrentUser: () => Promise<GetCurrentUserResponseDTO>
}

const createCurrentUserRepository = (): CurrentUserRepository => {
  const client = new BaseHttpClient()

  const getCurrentUser = async (): Promise<GetCurrentUserResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().getCurrentUser()

    const response = await client.request<GetCurrentUserResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.AUTH_ME
    })
    return response.data
  }

  return { getCurrentUser }
}

export default isMockEnabled() ? createMockCurrentUserRepository : createCurrentUserRepository
