/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetOrganizationsRequestDTO, GetOrganizationsResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockOrganizationsRepository from './mock-repository'

export interface OrganizationsRepository {
  getOrganizations: (
    params?: GetOrganizationsRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetOrganizationsResponseDTO>
}

const createOrganizationsRepository = (): OrganizationsRepository => {
  const client = new BaseHttpClient()

  const getOrganizations = async (
    params?: GetOrganizationsRequestDTO,
    signal?: AbortSignal
  ): Promise<GetOrganizationsResponseDTO> => {
    const response = await client.request<GetOrganizationsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_ORGANIZATIONS,
      params,
      signal
    })

    return response.data
  }

  return { getOrganizations }
}

export default isMockEnabled() ? createMockOrganizationsRepository : createOrganizationsRepository
