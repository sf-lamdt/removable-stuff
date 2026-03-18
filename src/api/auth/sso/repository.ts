/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { SsoLoginRequestDTO, SsoLoginResponseDTO } from './types'

export interface SsoRepository {
  ssoLogin: (requestDTO: SsoLoginRequestDTO, signal?: AbortSignal) => Promise<SsoLoginResponseDTO>
}

const createSsoRepository = (): SsoRepository => {
  const client = new BaseHttpClient()

  const ssoLogin = async (
    requestDTO: SsoLoginRequestDTO,
    signal?: AbortSignal
  ): Promise<SsoLoginResponseDTO> => {
    const response = await client.request<SsoLoginResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.AUTH_SSO,
      data: requestDTO,
      signal
    })

    return response.data
  }

  return { ssoLogin }
}

import { isMockEnabled } from '@/common/utils/mock'
import createMockSsoRepository from './mock-repository'

export default isMockEnabled() ? createMockSsoRepository : createSsoRepository
