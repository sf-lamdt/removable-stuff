/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockInsuranceBatchUpdateRepository from './mock-repository'
import type { BatchUpdateInsuranceRequestDTO, BatchUpdateInsuranceResponseDTO } from './types'

export interface InsuranceBatchUpdateRepository {
  batchUpdate: (
    requestDTO: BatchUpdateInsuranceRequestDTO,
    signal?: AbortSignal
  ) => Promise<BatchUpdateInsuranceResponseDTO>
}

const createInsuranceBatchUpdateRepository = (): InsuranceBatchUpdateRepository => {
  const client = new BaseHttpClient()

  const batchUpdate = async (
    requestDTO: BatchUpdateInsuranceRequestDTO,
    signal?: AbortSignal
  ): Promise<BatchUpdateInsuranceResponseDTO> => {
    const response = await client.request<BatchUpdateInsuranceResponseDTO>({
      method: HttpMethod.PUT,
      path: API_URLS.LABOR_INSURANCE_BATCH_UPDATE,
      data: requestDTO,
      signal
    })
    return response.data
  }

  return { batchUpdate }
}

export default isMockEnabled() ? createMockInsuranceBatchUpdateRepository : createInsuranceBatchUpdateRepository
