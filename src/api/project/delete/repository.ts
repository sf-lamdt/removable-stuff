import { isMockEnabled } from '@/common/utils/mock'
import createMockDeleteProjectRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'

export interface DeleteProjectRepository {
  deleteProject: (id: string) => Promise<void>
}

const createDeleteProjectRepository = (): DeleteProjectRepository => {
  const client = new BaseHttpClient()

  const deleteProject = async (id: string): Promise<void> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().deleteProject(id)

    await client.request<void>({
      method: HttpMethod.DELETE,
      path: API_URLS.PROJECT_DELETE.replace(':id', id)
    })
  }

  return { deleteProject }
}

export default isMockEnabled() ? createMockDeleteProjectRepository : createDeleteProjectRepository
