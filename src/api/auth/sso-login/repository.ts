import { isMockEnabled } from '@/common/utils/mock'
import createMockSsoLoginRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { SsoLoginRequestDTO, SsoLoginResponseDTO } from './types'

export interface SsoLoginRepository {
  ssoLogin: (params: SsoLoginRequestDTO) => Promise<SsoLoginResponseDTO>
}

const createSsoLoginRepository = (): SsoLoginRepository => {
  const client = new BaseHttpClient()

  const ssoLogin = async (
    params: SsoLoginRequestDTO
  ): Promise<SsoLoginResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().ssoLogin(params)

    const response = await client.request<SsoLoginResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.AUTH_SSO,
      data: params
    })
    return response.data
  }

  return { ssoLogin }
}

export default isMockEnabled() ? createMockSsoLoginRepository : createSsoLoginRepository
