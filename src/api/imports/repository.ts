/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockImportsRepository from './mock-repository'
import type {
  ValidateImportResponseDTO,
  ConfirmImportRequestDTO,
  ConfirmImportResponseDTO
} from './types'

export interface ImportsRepository {
  validateRaMasterImport: (
    file: File,
    signal?: AbortSignal
  ) => Promise<ValidateImportResponseDTO>
  confirmRaMasterImport: (
    requestDTO: ConfirmImportRequestDTO,
    signal?: AbortSignal
  ) => Promise<ConfirmImportResponseDTO>
}

const createImportsRepository = (): ImportsRepository => {
  const client = new BaseHttpClient()

  const validateRaMasterImport = async (
    file: File,
    signal?: AbortSignal
  ): Promise<ValidateImportResponseDTO> => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('action', 'VALIDATE')

    const response = await client.request<ValidateImportResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.IMPORT_RA_MASTER,
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
      signal
    })
    return response.data
  }

  const confirmRaMasterImport = async (
    requestDTO: ConfirmImportRequestDTO,
    signal?: AbortSignal
  ): Promise<ConfirmImportResponseDTO> => {
    const response = await client.request<ConfirmImportResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.IMPORT_RA_MASTER,
      data: { action: 'IMPORT', ...requestDTO },
      signal
    })
    return response.data
  }

  return { validateRaMasterImport, confirmRaMasterImport }
}

export default isMockEnabled() ? createMockImportsRepository : createImportsRepository
