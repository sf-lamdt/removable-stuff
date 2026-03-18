/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockAdminSettingsRepository from './mock-repository'
import type {
  GetSettingsResponseDTO,
  UpdateSettingsRequestDTO,
  UpdateSettingsResponseDTO,
  TestEmailResponseDTO
} from './types'

export interface AdminSettingsRepository {
  getSettings: (signal?: AbortSignal) => Promise<GetSettingsResponseDTO>
  updateSettings: (
    requestDTO: UpdateSettingsRequestDTO,
    signal?: AbortSignal
  ) => Promise<UpdateSettingsResponseDTO>
  testEmail: (signal?: AbortSignal) => Promise<TestEmailResponseDTO>
}

const createAdminSettingsRepository = (): AdminSettingsRepository => {
  const client = new BaseHttpClient()

  const getSettings = async (signal?: AbortSignal): Promise<GetSettingsResponseDTO> => {
    const response = await client.request<GetSettingsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.ADMIN_SETTINGS,
      signal
    })
    return response.data
  }

  const updateSettings = async (
    requestDTO: UpdateSettingsRequestDTO,
    signal?: AbortSignal
  ): Promise<UpdateSettingsResponseDTO> => {
    const response = await client.request<UpdateSettingsResponseDTO>({
      method: HttpMethod.PUT,
      path: API_URLS.ADMIN_SETTINGS,
      data: requestDTO,
      signal
    })
    return response.data
  }

  const testEmail = async (signal?: AbortSignal): Promise<TestEmailResponseDTO> => {
    const response = await client.request<TestEmailResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.ADMIN_SETTINGS_EMAIL_TEST,
      signal
    })
    return response.data
  }

  return { getSettings, updateSettings, testEmail }
}

export default isMockEnabled() ? createMockAdminSettingsRepository : createAdminSettingsRepository
