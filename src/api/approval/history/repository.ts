/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { ApprovalHistoryResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockApprovalHistoryRepository from './mock-repository'

export interface ApprovalHistoryRepository {
  getHistory: (id: string, signal?: AbortSignal) => Promise<ApprovalHistoryResponseDTO>
}

const createApprovalHistoryRepository = (): ApprovalHistoryRepository => {
  const client = new BaseHttpClient()

  const getHistory = async (
    id: string,
    signal?: AbortSignal
  ): Promise<ApprovalHistoryResponseDTO> => {
    const response = await client.request<ApprovalHistoryResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.APPROVAL_HISTORY.replace(':id', id),
      signal
    })

    return response.data
  }

  return { getHistory }
}

export default isMockEnabled() ? createMockApprovalHistoryRepository : createApprovalHistoryRepository
