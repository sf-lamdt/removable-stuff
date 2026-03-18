/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { SubmitApprovalRequestDTO, SubmitApprovalResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockSubmitApprovalRepository from './mock-repository'

export interface SubmitApprovalRepository {
  submit: (
    id: string,
    requestDTO: SubmitApprovalRequestDTO,
    signal?: AbortSignal
  ) => Promise<SubmitApprovalResponseDTO>
}

const createSubmitApprovalRepository = (): SubmitApprovalRepository => {
  const client = new BaseHttpClient()

  const submit = async (
    id: string,
    requestDTO: SubmitApprovalRequestDTO,
    signal?: AbortSignal
  ): Promise<SubmitApprovalResponseDTO> => {
    const response = await client.request<SubmitApprovalResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.APPROVAL_SUBMIT.replace(':id', id),
      data: requestDTO,
      signal
    })

    return response.data
  }

  return { submit }
}

export default isMockEnabled() ? createMockSubmitApprovalRepository : createSubmitApprovalRepository
