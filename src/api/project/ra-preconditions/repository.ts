/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type {
  GetRaPreconditionsResponseDTO,
  SaveRaPreconditionsRequestDTO,
  SaveRaPreconditionsResponseDTO
} from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockRaPreconditionsRepository from './mock-repository'

export interface RaPreconditionsRepository {
  getPreconditions: (
    id: string,
    v: number,
    signal?: AbortSignal
  ) => Promise<GetRaPreconditionsResponseDTO>
  savePreconditions: (
    id: string,
    v: number,
    requestDTO: SaveRaPreconditionsRequestDTO,
    signal?: AbortSignal
  ) => Promise<SaveRaPreconditionsResponseDTO>
}

const createRaPreconditionsRepository = (): RaPreconditionsRepository => {
  const client = new BaseHttpClient()

  const buildPath = (id: string, v: number) =>
    API_URLS.PROJECT_RA_PRECONDITIONS.replace(':id', id).replace(':v', v.toString())

  const getPreconditions = async (
    id: string,
    v: number,
    signal?: AbortSignal
  ): Promise<GetRaPreconditionsResponseDTO> => {
    const response = await client.request<GetRaPreconditionsResponseDTO>({
      method: HttpMethod.GET,
      path: buildPath(id, v),
      signal
    })

    return response.data
  }

  const savePreconditions = async (
    id: string,
    v: number,
    requestDTO: SaveRaPreconditionsRequestDTO,
    signal?: AbortSignal
  ): Promise<SaveRaPreconditionsResponseDTO> => {
    const response = await client.request<SaveRaPreconditionsResponseDTO>({
      method: HttpMethod.PUT,
      path: buildPath(id, v),
      data: requestDTO,
      signal
    })

    return response.data
  }

  return { getPreconditions, savePreconditions }
}

export default isMockEnabled() ? createMockRaPreconditionsRepository : createRaPreconditionsRepository
