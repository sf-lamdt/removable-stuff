/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { CopyProjectResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockProjectCopyRepository from './mock-repository'

export interface ProjectCopyRepository {
  copyProject: (id: string, signal?: AbortSignal) => Promise<CopyProjectResponseDTO>
}

const createProjectCopyRepository = (): ProjectCopyRepository => {
  const client = new BaseHttpClient()

  const copyProject = async (
    id: string,
    signal?: AbortSignal
  ): Promise<CopyProjectResponseDTO> => {
    const response = await client.request<CopyProjectResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.PROJECT_COPY.replace(':id', id),
      signal
    })

    return response.data
  }

  return { copyProject }
}

export default isMockEnabled() ? createMockProjectCopyRepository : createProjectCopyRepository
