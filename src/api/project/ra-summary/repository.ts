import { isMockEnabled } from '@/common/utils/mock'
import createMockRaSummaryRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type {
  GetRaSummaryResponseDTO,
  SetRaModeRequestDTO,
  SetRaModeResponseDTO
} from './types'

export interface RaSummaryRepository {
  getRaSummary: (id: string, v: number) => Promise<GetRaSummaryResponseDTO>
  setRaMode: (id: string, v: number, data: SetRaModeRequestDTO) => Promise<SetRaModeResponseDTO>
}

const createRaSummaryRepository = (): RaSummaryRepository => {
  const client = new BaseHttpClient()

  const getRaSummary = async (id: string, v: number): Promise<GetRaSummaryResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().getRaSummary(id, v)

    const response = await client.request<GetRaSummaryResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.PROJECT_RA_SUMMARY.replace(':id', id).replace(':v', String(v))
    })
    return response.data
  }

  const setRaMode = async (id: string, v: number, body: SetRaModeRequestDTO): Promise<SetRaModeResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().setRaMode(id, v, body)

    const response = await client.request<SetRaModeResponseDTO>({
      method: HttpMethod.PUT,
      path: API_URLS.PROJECT_RA_MODE.replace(':id', id).replace(':v', String(v)),
      data: body
    })
    return response.data
  }

  return { getRaSummary, setRaMode }
}

export default isMockEnabled() ? createMockRaSummaryRepository : createRaSummaryRepository
