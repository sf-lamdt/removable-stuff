/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { CreateProjectRequestDTO, CreateProjectResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockCreateProjectRepository from './mock-repository'

export interface CreateProjectRepository {
  createProject: (
    requestDTO: CreateProjectRequestDTO,
    signal?: AbortSignal
  ) => Promise<CreateProjectResponseDTO>
}

const createCreateProjectRepository = (): CreateProjectRepository => {
  const client = new BaseHttpClient()

  const createProject = async (
    requestDTO: CreateProjectRequestDTO,
    signal?: AbortSignal
  ): Promise<CreateProjectResponseDTO> => {
    const response = await client.request<CreateProjectResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.PROJECT_CREATE,
      data: requestDTO,
      signal
    })

    return response.data
  }

  return { createProject }
}

export default isMockEnabled() ? createMockCreateProjectRepository : createCreateProjectRepository
