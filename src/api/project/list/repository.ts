import { isMockEnabled } from '@/common/utils/mock'
import createMockProjectListRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetProjectListRequestDTO, GetProjectListResponseDTO } from './types'

export interface ProjectListRepository {
  getProjectList: (
    params?: GetProjectListRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetProjectListResponseDTO>
}

const createProjectListRepository = (): ProjectListRepository => {
  const client = new BaseHttpClient()

  const getProjectList = async (
    params?: GetProjectListRequestDTO,
    signal?: AbortSignal
  ): Promise<GetProjectListResponseDTO> => {
    const response = await client.request<GetProjectListResponseDTO['data']>({
      method: HttpMethod.GET,
      path: API_URLS.PROJECT_LIST,
      params,
      signal
    })

    return { data: response.data, meta: response.meta! }
  }

  return { getProjectList }
}

export default isMockEnabled() ? createMockProjectListRepository : createProjectListRepository
