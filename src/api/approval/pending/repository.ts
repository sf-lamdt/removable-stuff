/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetPendingApprovalsRequestDTO, GetPendingApprovalsResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockPendingApprovalsRepository from './mock-repository'

export interface PendingApprovalsRepository {
  getPendingApprovals: (
    params?: GetPendingApprovalsRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetPendingApprovalsResponseDTO>
}

const createPendingApprovalsRepository = (): PendingApprovalsRepository => {
  const client = new BaseHttpClient()

  const getPendingApprovals = async (
    params?: GetPendingApprovalsRequestDTO,
    signal?: AbortSignal
  ): Promise<GetPendingApprovalsResponseDTO> => {
    const response = await client.request<GetPendingApprovalsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.APPROVAL_PENDING,
      params,
      signal
    })

    return response.data
  }

  return { getPendingApprovals }
}

export default isMockEnabled() ? createMockPendingApprovalsRepository : createPendingApprovalsRepository
