/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockProjectDeleteRepository from './mock-repository'

export interface ProjectDeleteRepository {
  deleteDraft: (id: string, signal?: AbortSignal) => Promise<void>
}

const createProjectDeleteRepository = (): ProjectDeleteRepository => {
  const client = new BaseHttpClient()

  const deleteDraft = async (id: string, signal?: AbortSignal): Promise<void> => {
    await client.request<void>({
      method: HttpMethod.DELETE,
      path: API_URLS.PROJECT_DELETE.replace(':id', id),
      signal
    })
  }

  return { deleteDraft }
}

export default isMockEnabled() ? createMockProjectDeleteRepository : createProjectDeleteRepository
