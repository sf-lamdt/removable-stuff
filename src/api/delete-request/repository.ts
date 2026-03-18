/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type {
  DeleteRequestDTO,
  DeleteRequestResponseDTO,
  StageDecisionRequestDTO,
  StageRejectRequestDTO,
  Stage1ApproveResponseDTO,
  Stage1RejectResponseDTO,
  Stage2ApproveResponseDTO,
  Stage2RejectResponseDTO
} from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockDeleteRequestRepository from './mock-repository'

export interface DeleteRequestRepository {
  requestDelete: (
    id: string,
    requestDTO: DeleteRequestDTO,
    signal?: AbortSignal
  ) => Promise<DeleteRequestResponseDTO>
  approveStage1: (
    id: string,
    requestDTO?: StageDecisionRequestDTO,
    signal?: AbortSignal
  ) => Promise<Stage1ApproveResponseDTO>
  rejectStage1: (
    id: string,
    requestDTO: StageRejectRequestDTO,
    signal?: AbortSignal
  ) => Promise<Stage1RejectResponseDTO>
  approveStage2: (
    id: string,
    requestDTO?: StageDecisionRequestDTO,
    signal?: AbortSignal
  ) => Promise<Stage2ApproveResponseDTO>
  rejectStage2: (
    id: string,
    requestDTO: StageRejectRequestDTO,
    signal?: AbortSignal
  ) => Promise<Stage2RejectResponseDTO>
}

const createDeleteRequestRepository = (): DeleteRequestRepository => {
  const client = new BaseHttpClient()

  const requestDelete = async (
    id: string,
    requestDTO: DeleteRequestDTO,
    signal?: AbortSignal
  ): Promise<DeleteRequestResponseDTO> => {
    const response = await client.request<DeleteRequestResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.DELETE_REQUEST.replace(':id', id),
      data: requestDTO,
      signal
    })
    return response.data
  }

  const approveStage1 = async (
    id: string,
    requestDTO?: StageDecisionRequestDTO,
    signal?: AbortSignal
  ): Promise<Stage1ApproveResponseDTO> => {
    const response = await client.request<Stage1ApproveResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.DELETE_STAGE1_APPROVE.replace(':id', id),
      data: requestDTO,
      signal
    })
    return response.data
  }

  const rejectStage1 = async (
    id: string,
    requestDTO: StageRejectRequestDTO,
    signal?: AbortSignal
  ): Promise<Stage1RejectResponseDTO> => {
    const response = await client.request<Stage1RejectResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.DELETE_STAGE1_REJECT.replace(':id', id),
      data: requestDTO,
      signal
    })
    return response.data
  }

  const approveStage2 = async (
    id: string,
    requestDTO?: StageDecisionRequestDTO,
    signal?: AbortSignal
  ): Promise<Stage2ApproveResponseDTO> => {
    const response = await client.request<Stage2ApproveResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.DELETE_STAGE2_APPROVE.replace(':id', id),
      data: requestDTO,
      signal
    })
    return response.data
  }

  const rejectStage2 = async (
    id: string,
    requestDTO: StageRejectRequestDTO,
    signal?: AbortSignal
  ): Promise<Stage2RejectResponseDTO> => {
    const response = await client.request<Stage2RejectResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.DELETE_STAGE2_REJECT.replace(':id', id),
      data: requestDTO,
      signal
    })
    return response.data
  }

  return { requestDelete, approveStage1, rejectStage1, approveStage2, rejectStage2 }
}

export default isMockEnabled() ? createMockDeleteRequestRepository : createDeleteRequestRepository
