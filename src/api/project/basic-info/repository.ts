/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type {
  GetBasicInfoResponseDTO,
  SaveBasicInfoRequestDTO,
  SaveBasicInfoResponseDTO
} from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockBasicInfoRepository from './mock-repository'

export interface BasicInfoRepository {
  getBasicInfo: (
    id: string,
    v: number,
    signal?: AbortSignal
  ) => Promise<GetBasicInfoResponseDTO>
  saveBasicInfo: (
    id: string,
    v: number,
    requestDTO: SaveBasicInfoRequestDTO,
    signal?: AbortSignal
  ) => Promise<SaveBasicInfoResponseDTO>
}

const createBasicInfoRepository = (): BasicInfoRepository => {
  const client = new BaseHttpClient()

  const buildPath = (id: string, v: number) =>
    API_URLS.PROJECT_BASIC_INFO.replace(':id', id).replace(':v', v.toString())

  const getBasicInfo = async (
    id: string,
    v: number,
    signal?: AbortSignal
  ): Promise<GetBasicInfoResponseDTO> => {
    const response = await client.request<GetBasicInfoResponseDTO>({
      method: HttpMethod.GET,
      path: buildPath(id, v),
      signal
    })

    return response.data
  }

  const saveBasicInfo = async (
    id: string,
    v: number,
    requestDTO: SaveBasicInfoRequestDTO,
    signal?: AbortSignal
  ): Promise<SaveBasicInfoResponseDTO> => {
    const response = await client.request<SaveBasicInfoResponseDTO>({
      method: HttpMethod.PUT,
      path: buildPath(id, v),
      data: requestDTO,
      signal
    })

    return response.data
  }

  return { getBasicInfo, saveBasicInfo }
}

export default isMockEnabled() ? createMockBasicInfoRepository : createBasicInfoRepository
