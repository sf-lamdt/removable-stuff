/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type {
  LaborInsuranceDashboardRequestDTO,
  LaborInsuranceDashboardResponseDTO
} from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockLaborInsuranceDashboardRepository from './mock-repository'

export interface LaborInsuranceDashboardRepository {
  getLaborInsuranceDashboard: (
    params?: LaborInsuranceDashboardRequestDTO,
    signal?: AbortSignal
  ) => Promise<LaborInsuranceDashboardResponseDTO>
}

const createLaborInsuranceDashboardRepository = (): LaborInsuranceDashboardRepository => {
  const client = new BaseHttpClient()

  const getLaborInsuranceDashboard = async (
    params?: LaborInsuranceDashboardRequestDTO,
    signal?: AbortSignal
  ): Promise<LaborInsuranceDashboardResponseDTO> => {
    const response = await client.request<LaborInsuranceDashboardResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.DASHBOARD_LABOR_INSURANCE,
      params,
      signal
    })

    return response.data
  }

  return { getLaborInsuranceDashboard }
}

export default isMockEnabled() ? createMockLaborInsuranceDashboardRepository : createLaborInsuranceDashboardRepository
