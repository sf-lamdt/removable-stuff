/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { HandoverRequestDTO, HandoverResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockProjectHandoverRepository from './mock-repository'

export interface ProjectHandoverRepository {
  handover: (
    id: string,
    requestDTO: HandoverRequestDTO,
    signal?: AbortSignal
  ) => Promise<HandoverResponseDTO>
}

const createProjectHandoverRepository = (): ProjectHandoverRepository => {
  const client = new BaseHttpClient()

  const handover = async (
    id: string,
    requestDTO: HandoverRequestDTO,
    signal?: AbortSignal
  ): Promise<HandoverResponseDTO> => {
    const response = await client.request<HandoverResponseDTO>({
      method: HttpMethod.PUT,
      path: API_URLS.PROJECT_HANDOVER.replace(':id', id),
      data: requestDTO,
      signal
    })

    return response.data
  }

  return { handover }
}

export default isMockEnabled() ? createMockProjectHandoverRepository : createProjectHandoverRepository
