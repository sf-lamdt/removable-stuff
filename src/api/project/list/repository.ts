import { isMockEnabled } from '@/common/utils/mock'
import createMockProjectListRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetProjectListRequestDTO, GetProjectListResponseDTO } from './types'

export interface ProjectListRepository {
  getProjectList: (params?: GetProjectListRequestDTO) => Promise<GetProjectListResponseDTO>
}

const createProjectListRepository = (): ProjectListRepository => {
  const client = new BaseHttpClient()

  const getProjectList = async (
    params?: GetProjectListRequestDTO
  ): Promise<GetProjectListResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().getProjectList(params)

    const response = await client.request<{
      data: { items: GetProjectListResponseDTO['items'] }
      meta: GetProjectListResponseDTO['meta']
    }>({
      method: HttpMethod.GET,
      path: API_URLS.PROJECT_LIST,
      params
    })
    // meta is at envelope level (sibling of data), not inside data
    const envelope = response.data
    return { items: envelope.data.items, meta: envelope.meta }
  }

  return { getProjectList }
}

export default isMockEnabled() ? createMockProjectListRepository : createProjectListRepository
