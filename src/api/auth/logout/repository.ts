/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'

export interface LogoutRepository {
  logout: (signal?: AbortSignal) => Promise<void>
}

const createLogoutRepository = (): LogoutRepository => {
  const client = new BaseHttpClient()

  const logout = async (signal?: AbortSignal): Promise<void> => {
    await client.request<void>({
      method: HttpMethod.POST,
      path: API_URLS.AUTH_LOGOUT,
      signal
    })
  }

  return { logout }
}

import { isMockEnabled } from '@/common/utils/mock'
import createMockLogoutRepository from './mock-repository'

export default isMockEnabled() ? createMockLogoutRepository : createLogoutRepository
