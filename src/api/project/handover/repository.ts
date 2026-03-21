import { isMockEnabled } from '@/common/utils/mock'
import createMockHandoverProjectRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { HandoverProjectRequestDTO, HandoverProjectResponseDTO } from './types'

export interface HandoverProjectRepository {
  handoverProject: (id: string, params: HandoverProjectRequestDTO) => Promise<HandoverProjectResponseDTO>
}

const createHandoverProjectRepository = (): HandoverProjectRepository => {
  const client = new BaseHttpClient()

  const handoverProject = async (
    id: string,
    params: HandoverProjectRequestDTO
  ): Promise<HandoverProjectResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().handoverProject(id, params)

    const response = await client.request<HandoverProjectResponseDTO>({
      method: HttpMethod.PUT,
      path: API_URLS.PROJECT_HANDOVER.replace(':id', id),
      data: params
    })
    return response.data
  }

  return { handoverProject }
}

export default isMockEnabled() ? createMockHandoverProjectRepository : createHandoverProjectRepository
