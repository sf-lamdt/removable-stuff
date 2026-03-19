import { isMockEnabled } from '@/common/utils/mock'
import createMockRaAssessmentRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type {
  GetRaAssessmentResponseDTO,
  SaveRaAssessmentRequestDTO,
  SaveRaAssessmentResponseDTO
} from './types'

export interface RaAssessmentRepository {
  getRaAssessment: (id: string, v: number) => Promise<GetRaAssessmentResponseDTO>
  saveRaAssessment: (id: string, v: number, data: SaveRaAssessmentRequestDTO) => Promise<SaveRaAssessmentResponseDTO>
}

const createRaAssessmentRepository = (): RaAssessmentRepository => {
  const client = new BaseHttpClient()

  const getRaAssessment = async (id: string, v: number): Promise<GetRaAssessmentResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().getRaAssessment(id, v)

    const response = await client.request<GetRaAssessmentResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.PROJECT_RA_ASSESSMENT.replace(':id', id).replace(':v', String(v))
    })
    return response.data
  }

  const saveRaAssessment = async (id: string, v: number, body: SaveRaAssessmentRequestDTO): Promise<SaveRaAssessmentResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().saveRaAssessment(id, v, body)

    const response = await client.request<SaveRaAssessmentResponseDTO>({
      method: HttpMethod.PUT,
      path: API_URLS.PROJECT_RA_ASSESSMENT.replace(':id', id).replace(':v', String(v)),
      data: body
    })
    return response.data
  }

  return { getRaAssessment, saveRaAssessment }
}

export default isMockEnabled() ? createMockRaAssessmentRepository : createRaAssessmentRepository
