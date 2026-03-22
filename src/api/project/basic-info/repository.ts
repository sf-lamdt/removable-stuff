import { isMockEnabled } from '@/common/utils/mock'
import createMockBasicInfoRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type {
  GetBasicInfoResponseDTO,
  SaveBasicInfoRequestDTO,
  SaveBasicInfoResponseDTO
} from './types'

export interface BasicInfoRepository {
  getBasicInfo: (id: string, v: number) => Promise<GetBasicInfoResponseDTO>
  saveBasicInfo: (id: string, v: number, data: SaveBasicInfoRequestDTO) => Promise<SaveBasicInfoResponseDTO>
}

const createBasicInfoRepository = (): BasicInfoRepository => {
  const client = new BaseHttpClient()

  const getBasicInfo = async (id: string, v: number): Promise<GetBasicInfoResponseDTO> => {
    const response = await client.request<GetBasicInfoResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.PROJECT_BASIC_INFO.replace(':id', id).replace(':v', String(v))
    })
    return response.data
  }

  const saveBasicInfo = async (id: string, v: number, body: SaveBasicInfoRequestDTO): Promise<SaveBasicInfoResponseDTO> => {
    const response = await client.request<SaveBasicInfoResponseDTO>({
      method: HttpMethod.PUT,
      path: API_URLS.PROJECT_BASIC_INFO.replace(':id', id).replace(':v', String(v)),
      data: body
    })
    return response.data
  }

  return { getBasicInfo, saveBasicInfo }
}

export default isMockEnabled() ? createMockBasicInfoRepository : createBasicInfoRepository
