import { isMockEnabled } from '@/common/utils/mock'
import createMockCreateProjectRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { CreateProjectRequestDTO, CreateProjectResponseDTO } from './types'

export interface CreateProjectRepository {
  createProject: (params: CreateProjectRequestDTO) => Promise<CreateProjectResponseDTO>
}

const createCreateProjectRepository = (): CreateProjectRepository => {
  const client = new BaseHttpClient()

  const createProject = async (
    params: CreateProjectRequestDTO
  ): Promise<CreateProjectResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().createProject(params)

    const response = await client.request<CreateProjectResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.PROJECT_CREATE,
      data: params
    })
    return response.data
  }

  return { createProject }
}

export default isMockEnabled() ? createMockCreateProjectRepository : createCreateProjectRepository
