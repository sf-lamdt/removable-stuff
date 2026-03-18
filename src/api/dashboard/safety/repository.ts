/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { SafetyDashboardRequestDTO, SafetyDashboardResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockSafetyDashboardRepository from './mock-repository'

export interface SafetyDashboardRepository {
  getSafetyDashboard: (
    params?: SafetyDashboardRequestDTO,
    signal?: AbortSignal
  ) => Promise<SafetyDashboardResponseDTO>
}

const createSafetyDashboardRepository = (): SafetyDashboardRepository => {
  const client = new BaseHttpClient()

  const getSafetyDashboard = async (
    params?: SafetyDashboardRequestDTO,
    signal?: AbortSignal
  ): Promise<SafetyDashboardResponseDTO> => {
    const response = await client.request<SafetyDashboardResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.DASHBOARD_SAFETY,
      params,
      signal
    })

    return response.data
  }

  return { getSafetyDashboard }
}

export default isMockEnabled() ? createMockSafetyDashboardRepository : createSafetyDashboardRepository
