/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { CompleteProjectRequestDTO, CompleteProjectResponseDTO } from './types'

export interface ProjectCompleteRepository {
  completeProject: (
    id: string,
    requestDTO: CompleteProjectRequestDTO,
    signal?: AbortSignal
  ) => Promise<CompleteProjectResponseDTO>
}

const createProjectCompleteRepository = (): ProjectCompleteRepository => {
  const client = new BaseHttpClient()

  const completeProject = async (
    id: string,
    requestDTO: CompleteProjectRequestDTO,
    signal?: AbortSignal
  ): Promise<CompleteProjectResponseDTO> => {
    const response = await client.request<CompleteProjectResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.PROJECT_COMPLETE.replace(':id', id),
      data: requestDTO,
      signal
    })

    return response.data
  }

  return { completeProject }
}

export default createProjectCompleteRepository
