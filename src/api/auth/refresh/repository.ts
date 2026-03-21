import { isMockEnabled } from '@/common/utils/mock'
import createMockRefreshTokenRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { RefreshTokenRequestDTO, RefreshTokenResponseDTO } from './types'

export interface RefreshTokenRepository {
  refreshToken: (params?: RefreshTokenRequestDTO) => Promise<RefreshTokenResponseDTO>
}

const createRefreshTokenRepository = (): RefreshTokenRepository => {
  const client = new BaseHttpClient()

  const refreshToken = async (
    params?: RefreshTokenRequestDTO
  ): Promise<RefreshTokenResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().refreshToken(params)

    const response = await client.request<RefreshTokenResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.AUTH_REFRESH,
      data: params
    })
    return response.data
  }

  return { refreshToken }
}

export default isMockEnabled() ? createMockRefreshTokenRepository : createRefreshTokenRepository
