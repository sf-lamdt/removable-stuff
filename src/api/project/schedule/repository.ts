import { isMockEnabled } from '@/common/utils/mock'
import createMockScheduleRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type {
  GetScheduleResponseDTO,
  SaveScheduleRequestDTO,
  SaveScheduleResponseDTO
} from './types'

export interface ScheduleRepository {
  getSchedule: (id: string, v: number) => Promise<GetScheduleResponseDTO>
  saveSchedule: (id: string, v: number, data: SaveScheduleRequestDTO) => Promise<SaveScheduleResponseDTO>
}

const createScheduleRepository = (): ScheduleRepository => {
  const client = new BaseHttpClient()

  const getSchedule = async (id: string, v: number): Promise<GetScheduleResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().getSchedule(id, v)

    const response = await client.request<GetScheduleResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.PROJECT_SCHEDULE.replace(':id', id).replace(':v', String(v))
    })
    return response.data
  }

  const saveSchedule = async (id: string, v: number, body: SaveScheduleRequestDTO): Promise<SaveScheduleResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().saveSchedule(id, v, body)

    const response = await client.request<SaveScheduleResponseDTO>({
      method: HttpMethod.PUT,
      path: API_URLS.PROJECT_SCHEDULE.replace(':id', id).replace(':v', String(v)),
      data: body
    })
    return response.data
  }

  return { getSchedule, saveSchedule }
}

export default isMockEnabled() ? createMockScheduleRepository : createScheduleRepository
