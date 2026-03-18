/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockRaMeetingsRepository from './mock-repository'
import type {
  GetRaMeetingsRequestDTO,
  GetRaMeetingsResponseDTO,
  BatchUpdateMeetingsRequestDTO,
  BatchUpdateMeetingsResponseDTO
} from './types'

export interface RaMeetingsRepository {
  getMeetings: (
    params: GetRaMeetingsRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetRaMeetingsResponseDTO>
  batchUpdate: (
    requestDTO: BatchUpdateMeetingsRequestDTO,
    signal?: AbortSignal
  ) => Promise<BatchUpdateMeetingsResponseDTO>
}

const createRaMeetingsRepository = (): RaMeetingsRepository => {
  const client = new BaseHttpClient()

  const getMeetings = async (
    params: GetRaMeetingsRequestDTO,
    signal?: AbortSignal
  ): Promise<GetRaMeetingsResponseDTO> => {
    const response = await client.request<GetRaMeetingsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.SAFETY_RA_MEETINGS,
      params,
      signal
    })
    return response.data
  }

  const batchUpdate = async (
    requestDTO: BatchUpdateMeetingsRequestDTO,
    signal?: AbortSignal
  ): Promise<BatchUpdateMeetingsResponseDTO> => {
    const response = await client.request<BatchUpdateMeetingsResponseDTO>({
      method: HttpMethod.PUT,
      path: API_URLS.SAFETY_RA_MEETINGS_BATCH_UPDATE,
      data: requestDTO,
      signal
    })
    return response.data
  }

  return { getMeetings, batchUpdate }
}

export default isMockEnabled() ? createMockRaMeetingsRepository : createRaMeetingsRepository
