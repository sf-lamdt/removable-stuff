/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { CurrentUserResponseDTO } from './types'

export interface MeRepository {
  getCurrentUser: (signal?: AbortSignal) => Promise<CurrentUserResponseDTO>
}

const createMeRepository = (): MeRepository => {
  const client = new BaseHttpClient()

  const getCurrentUser = async (signal?: AbortSignal): Promise<CurrentUserResponseDTO> => {
    const response = await client.request<CurrentUserResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.AUTH_ME,
      signal
    })

    return response.data
  }

  return { getCurrentUser }
}

import { isMockEnabled } from '@/common/utils/mock'
import createMockMeRepository from './mock-repository'

export default isMockEnabled() ? createMockMeRepository : createMeRepository
