/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { LoginDTO, LoginParams } from './types'

export interface LoginRepository {
  login: (params: LoginParams, signal?: AbortSignal) => Promise<LoginDTO>
}

const createLoginRepository = (): LoginRepository => {
  const client = new BaseHttpClient()

  const login = async (params: LoginParams, signal?: AbortSignal): Promise<LoginDTO> => {
    const response = await client.request<LoginDTO>({
      method: HttpMethod.POST,
      path: API_URLS.AUTH_LOGIN,
      data: params,
      signal
    })

    return response.data
  }

  return { login }
}

export default createLoginRepository
