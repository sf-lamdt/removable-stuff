import { isMockEnabled } from '@/common/utils/mock'
import createMockOrganizationsRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetOrganizationsRequestDTO, GetOrganizationsResponseDTO } from './types'

export interface OrganizationsRepository {
  getOrganizations: (params: GetOrganizationsRequestDTO) => Promise<GetOrganizationsResponseDTO>
}

const createOrganizationsRepository = (): OrganizationsRepository => {
  const client = new BaseHttpClient()

  const getOrganizations = async (
    params: GetOrganizationsRequestDTO
  ): Promise<GetOrganizationsResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().getOrganizations(params)

    const response = await client.request<GetOrganizationsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_ORGANIZATIONS,
      params
    })
    return response.data
  }

  return { getOrganizations }
}

export default isMockEnabled() ? createMockOrganizationsRepository : createOrganizationsRepository
