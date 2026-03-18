/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetMitigationsRequestDTO, GetMitigationsResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockMitigationsRepository from './mock-repository'

export interface MitigationsRepository {
  getMitigations: (
    params?: GetMitigationsRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetMitigationsResponseDTO>
}

const createMitigationsRepository = (): MitigationsRepository => {
  const client = new BaseHttpClient()

  const getMitigations = async (
    params?: GetMitigationsRequestDTO,
    signal?: AbortSignal
  ): Promise<GetMitigationsResponseDTO> => {
    const response = await client.request<GetMitigationsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_MITIGATIONS,
      params,
      signal
    })

    return response.data
  }

  return { getMitigations }
}

export default isMockEnabled() ? createMockMitigationsRepository : createMitigationsRepository
