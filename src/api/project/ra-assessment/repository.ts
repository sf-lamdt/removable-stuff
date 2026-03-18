/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type {
  GetRaAssessmentResponseDTO,
  SaveRaAssessmentRequestDTO,
  SaveRaAssessmentResponseDTO
} from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockRaAssessmentRepository from './mock-repository'

export interface RaAssessmentRepository {
  getAssessment: (
    id: string,
    v: number,
    signal?: AbortSignal
  ) => Promise<GetRaAssessmentResponseDTO>
  saveAssessment: (
    id: string,
    v: number,
    requestDTO: SaveRaAssessmentRequestDTO,
    signal?: AbortSignal
  ) => Promise<SaveRaAssessmentResponseDTO>
}

const createRaAssessmentRepository = (): RaAssessmentRepository => {
  const client = new BaseHttpClient()

  const buildPath = (id: string, v: number) =>
    API_URLS.PROJECT_RA_ASSESSMENT.replace(':id', id).replace(':v', v.toString())

  const getAssessment = async (
    id: string,
    v: number,
    signal?: AbortSignal
  ): Promise<GetRaAssessmentResponseDTO> => {
    const response = await client.request<GetRaAssessmentResponseDTO>({
      method: HttpMethod.GET,
      path: buildPath(id, v),
      signal
    })

    return response.data
  }

  const saveAssessment = async (
    id: string,
    v: number,
    requestDTO: SaveRaAssessmentRequestDTO,
    signal?: AbortSignal
  ): Promise<SaveRaAssessmentResponseDTO> => {
    const response = await client.request<SaveRaAssessmentResponseDTO>({
      method: HttpMethod.PUT,
      path: buildPath(id, v),
      data: requestDTO,
      signal
    })

    return response.data
  }

  return { getAssessment, saveAssessment }
}

export default isMockEnabled() ? createMockRaAssessmentRepository : createRaAssessmentRepository
