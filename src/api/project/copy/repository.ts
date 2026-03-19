import { isMockEnabled } from '@/common/utils/mock'
import createMockCopyProjectRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { CopyProjectResponseDTO } from './types'

export interface CopyProjectRepository {
  copyProject: (id: string) => Promise<CopyProjectResponseDTO>
}

const createCopyProjectRepository = (): CopyProjectRepository => {
  const client = new BaseHttpClient()

  const copyProject = async (id: string): Promise<CopyProjectResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().copyProject(id)

    const response = await client.request<CopyProjectResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.PROJECT_COPY.replace(':id', id)
    })
    return response.data
  }

  return { copyProject }
}

export default isMockEnabled() ? createMockCopyProjectRepository : createCopyProjectRepository
