/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockInsuranceProjectsRepository from './mock-repository'
import type { GetInsuranceProjectsRequestDTO, GetInsuranceProjectsResponseDTO } from './types'

export interface InsuranceProjectsRepository {
  getInsuranceProjects: (
    params?: GetInsuranceProjectsRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetInsuranceProjectsResponseDTO>
}

const createInsuranceProjectsRepository = (): InsuranceProjectsRepository => {
  const client = new BaseHttpClient()

  const getInsuranceProjects = async (
    params?: GetInsuranceProjectsRequestDTO,
    signal?: AbortSignal
  ): Promise<GetInsuranceProjectsResponseDTO> => {
    const response = await client.request<GetInsuranceProjectsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.LABOR_INSURANCE_PROJECTS,
      params,
      signal
    })
    return response.data
  }

  return { getInsuranceProjects }
}

export default isMockEnabled() ? createMockInsuranceProjectsRepository : createInsuranceProjectsRepository
