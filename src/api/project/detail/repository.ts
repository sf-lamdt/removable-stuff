/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetProjectDetailRequestDTO, ProjectDetailResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockProjectDetailRepository from './mock-repository'

export interface ProjectDetailRepository {
  getDetail: (
    id: string,
    params?: GetProjectDetailRequestDTO,
    signal?: AbortSignal
  ) => Promise<ProjectDetailResponseDTO>
}

const createProjectDetailRepository = (): ProjectDetailRepository => {
  const client = new BaseHttpClient()

  const getDetail = async (
    id: string,
    params?: GetProjectDetailRequestDTO,
    signal?: AbortSignal
  ): Promise<ProjectDetailResponseDTO> => {
    const response = await client.request<ProjectDetailResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.PROJECT_DETAIL.replace(':id', id),
      params,
      signal
    })

    return response.data
  }

  return { getDetail }
}

export default isMockEnabled() ? createMockProjectDetailRepository : createProjectDetailRepository
