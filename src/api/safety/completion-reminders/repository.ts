/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockCompletionRemindersRepository from './mock-repository'
import type {
  GetRemindersRequestDTO,
  GetRemindersResponseDTO,
  SendRemindersRequestDTO,
  SendRemindersResponseDTO
} from './types'

export interface CompletionRemindersRepository {
  getReminders: (
    params?: GetRemindersRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetRemindersResponseDTO>
  sendReminders: (
    requestDTO: SendRemindersRequestDTO,
    signal?: AbortSignal
  ) => Promise<SendRemindersResponseDTO>
}

const createCompletionRemindersRepository = (): CompletionRemindersRepository => {
  const client = new BaseHttpClient()

  const getReminders = async (
    params?: GetRemindersRequestDTO,
    signal?: AbortSignal
  ): Promise<GetRemindersResponseDTO> => {
    const response = await client.request<GetRemindersResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.SAFETY_COMPLETION_REMINDERS,
      params,
      signal
    })
    return response.data
  }

  const sendReminders = async (
    requestDTO: SendRemindersRequestDTO,
    signal?: AbortSignal
  ): Promise<SendRemindersResponseDTO> => {
    const response = await client.request<SendRemindersResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.SAFETY_COMPLETION_REMINDERS_SEND,
      data: requestDTO,
      signal
    })
    return response.data
  }

  return { getReminders, sendReminders }
}

export default isMockEnabled() ? createMockCompletionRemindersRepository : createCompletionRemindersRepository
