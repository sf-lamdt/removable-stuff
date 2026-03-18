/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { LoginRequestDTO, LoginResponseDTO } from './types'

export interface LoginRepository {
  login: (requestDTO: LoginRequestDTO, signal?: AbortSignal) => Promise<LoginResponseDTO>
}

const createLoginRepository = (): LoginRepository => {
  const client = new BaseHttpClient()

  const login = async (
    requestDTO: LoginRequestDTO,
    signal?: AbortSignal
  ): Promise<LoginResponseDTO> => {
    const response = await client.request<LoginResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.AUTH_LOGIN,
      data: requestDTO,
      signal
    })

    return response.data
  }

  return { login }
}

import { isMockEnabled } from '@/common/utils/mock'
import createMockLoginRepository from './mock-repository'

export default isMockEnabled() ? createMockLoginRepository : createLoginRepository
