/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockAdminEmailTemplatesRepository from './mock-repository'
import type {
  GetEmailTemplatesResponseDTO,
  UpdateEmailTemplateRequestDTO,
  UpdateEmailTemplateResponseDTO
} from './types'

export interface AdminEmailTemplatesRepository {
  getTemplates: (signal?: AbortSignal) => Promise<GetEmailTemplatesResponseDTO>
  updateTemplate: (
    templateCode: string,
    requestDTO: UpdateEmailTemplateRequestDTO,
    signal?: AbortSignal
  ) => Promise<UpdateEmailTemplateResponseDTO>
}

const createAdminEmailTemplatesRepository = (): AdminEmailTemplatesRepository => {
  const client = new BaseHttpClient()

  const getTemplates = async (
    signal?: AbortSignal
  ): Promise<GetEmailTemplatesResponseDTO> => {
    const response = await client.request<GetEmailTemplatesResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.ADMIN_EMAIL_TEMPLATES,
      signal
    })
    return response.data
  }

  const updateTemplate = async (
    templateCode: string,
    requestDTO: UpdateEmailTemplateRequestDTO,
    signal?: AbortSignal
  ): Promise<UpdateEmailTemplateResponseDTO> => {
    const response = await client.request<UpdateEmailTemplateResponseDTO>({
      method: HttpMethod.PUT,
      path: API_URLS.ADMIN_EMAIL_TEMPLATE_DETAIL.replace(':templateCode', templateCode),
      data: requestDTO,
      signal
    })
    return response.data
  }

  return { getTemplates, updateTemplate }
}

export default isMockEnabled() ? createMockAdminEmailTemplatesRepository : createAdminEmailTemplatesRepository
