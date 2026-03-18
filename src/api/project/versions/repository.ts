/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { VersionListResponseDTO, CreateVersionResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockProjectVersionsRepository from './mock-repository'

export interface ProjectVersionsRepository {
  getVersions: (id: string, signal?: AbortSignal) => Promise<VersionListResponseDTO>
  createVersion: (id: string, signal?: AbortSignal) => Promise<CreateVersionResponseDTO>
}

const createProjectVersionsRepository = (): ProjectVersionsRepository => {
  const client = new BaseHttpClient()

  const getVersions = async (
    id: string,
    signal?: AbortSignal
  ): Promise<VersionListResponseDTO> => {
    const response = await client.request<VersionListResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.PROJECT_VERSIONS.replace(':id', id),
      signal
    })

    return response.data
  }

  const createVersion = async (
    id: string,
    signal?: AbortSignal
  ): Promise<CreateVersionResponseDTO> => {
    const response = await client.request<CreateVersionResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.PROJECT_VERSION_CREATE.replace(':id', id),
      signal
    })

    return response.data
  }

  return { getVersions, createVersion }
}

export default isMockEnabled() ? createMockProjectVersionsRepository : createProjectVersionsRepository
