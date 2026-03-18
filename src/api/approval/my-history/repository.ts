/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetMyApprovalHistoryRequestDTO, GetMyApprovalHistoryResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockMyApprovalHistoryRepository from './mock-repository'

export interface MyApprovalHistoryRepository {
  getMyHistory: (
    params?: GetMyApprovalHistoryRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetMyApprovalHistoryResponseDTO>
}

const createMyApprovalHistoryRepository = (): MyApprovalHistoryRepository => {
  const client = new BaseHttpClient()

  const getMyHistory = async (
    params?: GetMyApprovalHistoryRequestDTO,
    signal?: AbortSignal
  ): Promise<GetMyApprovalHistoryResponseDTO> => {
    const response = await client.request<GetMyApprovalHistoryResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.APPROVAL_MY_HISTORY,
      params,
      signal
    })

    return response.data
  }

  return { getMyHistory }
}

export default isMockEnabled() ? createMockMyApprovalHistoryRepository : createMyApprovalHistoryRepository
