/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockRaMastersRepository from './mock-repository'
import type { GetRaMastersRequestDTO, GetRaMastersResponseDTO } from './types'

export interface RaMastersRepository {
  getRaMasters: (
    params: GetRaMastersRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetRaMastersResponseDTO>
}

const createRaMastersRepository = (): RaMastersRepository => {
  const client = new BaseHttpClient()

  const getRaMasters = async (
    params: GetRaMastersRequestDTO,
    signal?: AbortSignal
  ): Promise<GetRaMastersResponseDTO> => {
    const response = await client.request<GetRaMastersResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.SAFETY_RA_MASTERS,
      params,
      signal
    })
    return response.data
  }

  return { getRaMasters }
}

export default isMockEnabled() ? createMockRaMastersRepository : createRaMastersRepository
