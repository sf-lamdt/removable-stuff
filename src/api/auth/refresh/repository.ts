/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { RefreshRequestDTO, RefreshResponseDTO } from './types'

export interface RefreshRepository {
  refresh: (requestDTO: RefreshRequestDTO, signal?: AbortSignal) => Promise<RefreshResponseDTO>
}

const createRefreshRepository = (): RefreshRepository => {
  const client = new BaseHttpClient()

  const refresh = async (
    requestDTO: RefreshRequestDTO,
    signal?: AbortSignal
  ): Promise<RefreshResponseDTO> => {
    const response = await client.request<RefreshResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.AUTH_REFRESH,
      data: requestDTO,
      signal
    })

    return response.data
  }

  return { refresh }
}

import { isMockEnabled } from '@/common/utils/mock'
import createMockRefreshRepository from './mock-repository'

export default isMockEnabled() ? createMockRefreshRepository : createRefreshRepository
