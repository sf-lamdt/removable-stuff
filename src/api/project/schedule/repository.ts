/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type {
  GetScheduleResponseDTO,
  SaveScheduleRequestDTO,
  SaveScheduleResponseDTO
} from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockScheduleRepository from './mock-repository'

export interface ScheduleRepository {
  getSchedule: (id: string, v: number, signal?: AbortSignal) => Promise<GetScheduleResponseDTO>
  saveSchedule: (
    id: string,
    v: number,
    requestDTO: SaveScheduleRequestDTO,
    signal?: AbortSignal
  ) => Promise<SaveScheduleResponseDTO>
}

const createScheduleRepository = (): ScheduleRepository => {
  const client = new BaseHttpClient()

  const buildPath = (id: string, v: number) =>
    API_URLS.PROJECT_SCHEDULE.replace(':id', id).replace(':v', v.toString())

  const getSchedule = async (
    id: string,
    v: number,
    signal?: AbortSignal
  ): Promise<GetScheduleResponseDTO> => {
    const response = await client.request<GetScheduleResponseDTO>({
      method: HttpMethod.GET,
      path: buildPath(id, v),
      signal
    })

    return response.data
  }

  const saveSchedule = async (
    id: string,
    v: number,
    requestDTO: SaveScheduleRequestDTO,
    signal?: AbortSignal
  ): Promise<SaveScheduleResponseDTO> => {
    const response = await client.request<SaveScheduleResponseDTO>({
      method: HttpMethod.PUT,
      path: buildPath(id, v),
      data: requestDTO,
      signal
    })

    return response.data
  }

  return { getSchedule, saveSchedule }
}

export default isMockEnabled() ? createMockScheduleRepository : createScheduleRepository
