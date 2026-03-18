/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockAdminTemplatesRepository from './mock-repository'
import type { UploadTemplateResponseDTO } from './types'

export interface AdminTemplatesRepository {
  uploadExportTemplate: (
    file: File,
    templateType: string,
    signal?: AbortSignal
  ) => Promise<UploadTemplateResponseDTO>
  uploadImportTemplate: (
    file: File,
    templateType: string,
    signal?: AbortSignal
  ) => Promise<UploadTemplateResponseDTO>
}

const createAdminTemplatesRepository = (): AdminTemplatesRepository => {
  const client = new BaseHttpClient()

  const uploadTemplate = async (
    path: string,
    file: File,
    templateType: string,
    signal?: AbortSignal
  ): Promise<UploadTemplateResponseDTO> => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('template_type', templateType)

    const response = await client.request<UploadTemplateResponseDTO>({
      method: HttpMethod.POST,
      path,
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
      signal
    })
    return response.data
  }

  const uploadExportTemplate = (file: File, templateType: string, signal?: AbortSignal) =>
    uploadTemplate(API_URLS.ADMIN_TEMPLATES_EXPORT, file, templateType, signal)

  const uploadImportTemplate = (file: File, templateType: string, signal?: AbortSignal) =>
    uploadTemplate(API_URLS.ADMIN_TEMPLATES_IMPORT, file, templateType, signal)

  return { uploadExportTemplate, uploadImportTemplate }
}

export default isMockEnabled() ? createMockAdminTemplatesRepository : createAdminTemplatesRepository
