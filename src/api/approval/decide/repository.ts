/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type {
  ApproveRequestDTO,
  RejectRequestDTO,
  ApprovalDecisionResponseDTO
} from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockApprovalDecideRepository from './mock-repository'

export interface ApprovalDecideRepository {
  approve: (
    id: string,
    requestDTO?: ApproveRequestDTO,
    signal?: AbortSignal
  ) => Promise<ApprovalDecisionResponseDTO>
  reject: (
    id: string,
    requestDTO: RejectRequestDTO,
    signal?: AbortSignal
  ) => Promise<ApprovalDecisionResponseDTO>
}

const createApprovalDecideRepository = (): ApprovalDecideRepository => {
  const client = new BaseHttpClient()

  const approve = async (
    id: string,
    requestDTO?: ApproveRequestDTO,
    signal?: AbortSignal
  ): Promise<ApprovalDecisionResponseDTO> => {
    const response = await client.request<ApprovalDecisionResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.APPROVAL_APPROVE.replace(':id', id),
      data: requestDTO,
      signal
    })

    return response.data
  }

  const reject = async (
    id: string,
    requestDTO: RejectRequestDTO,
    signal?: AbortSignal
  ): Promise<ApprovalDecisionResponseDTO> => {
    const response = await client.request<ApprovalDecisionResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.APPROVAL_REJECT.replace(':id', id),
      data: requestDTO,
      signal
    })

    return response.data
  }

  return { approve, reject }
}

export default isMockEnabled() ? createMockApprovalDecideRepository : createApprovalDecideRepository
