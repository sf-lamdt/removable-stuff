import { isMockEnabled } from '@/common/utils/mock'
import createMockMitigationsRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetMitigationsRequestDTO, GetMitigationsResponseDTO } from './types'

export interface MitigationsRepository {
  getMitigations: (params: GetMitigationsRequestDTO) => Promise<GetMitigationsResponseDTO>
}

const createMitigationsRepository = (): MitigationsRepository => {
  const client = new BaseHttpClient()

  const getMitigations = async (
    params: GetMitigationsRequestDTO
  ): Promise<GetMitigationsResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().getMitigations(params)

    const response = await client.request<GetMitigationsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_MITIGATIONS,
      params
    })
    return response.data
  }

  return { getMitigations }
}

export default isMockEnabled() ? createMockMitigationsRepository : createMitigationsRepository
