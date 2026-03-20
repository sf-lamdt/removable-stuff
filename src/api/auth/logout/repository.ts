import { isMockEnabled } from '@/common/utils/mock'
import createMockLogoutRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'

export interface LogoutRepository {
  logout: () => Promise<void>
}

const createLogoutRepository = (): LogoutRepository => {
  const client = new BaseHttpClient()

  const logout = async (): Promise<void> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().logout()

    await client.request<void>({
      method: HttpMethod.POST,
      path: API_URLS.AUTH_LOGOUT
    })
  }

  return { logout }
}

export default isMockEnabled() ? createMockLogoutRepository : createLogoutRepository
