import { isMockEnabled } from '@/common/utils/mock'
import createMockRaPreconditionsRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type {
  GetRaPreconditionsResponseDTO,
  SaveRaPreconditionsRequestDTO,
  SaveRaPreconditionsResponseDTO
} from './types'

export interface RaPreconditionsRepository {
  getRaPreconditions: (id: string, v: number) => Promise<GetRaPreconditionsResponseDTO>
  saveRaPreconditions: (id: string, v: number, data: SaveRaPreconditionsRequestDTO) => Promise<SaveRaPreconditionsResponseDTO>
}

const createRaPreconditionsRepository = (): RaPreconditionsRepository => {
  const client = new BaseHttpClient()

  const getRaPreconditions = async (id: string, v: number): Promise<GetRaPreconditionsResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().getRaPreconditions(id, v)

    const response = await client.request<GetRaPreconditionsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.PROJECT_RA_PRECONDITIONS.replace(':id', id).replace(':v', String(v))
    })
    return response.data
  }

  const saveRaPreconditions = async (id: string, v: number, body: SaveRaPreconditionsRequestDTO): Promise<SaveRaPreconditionsResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().saveRaPreconditions(id, v, body)

    const response = await client.request<SaveRaPreconditionsResponseDTO>({
      method: HttpMethod.PUT,
      path: API_URLS.PROJECT_RA_PRECONDITIONS.replace(':id', id).replace(':v', String(v)),
      data: body
    })
    return response.data
  }

  return { getRaPreconditions, saveRaPreconditions }
}

export default isMockEnabled() ? createMockRaPreconditionsRepository : createRaPreconditionsRepository
