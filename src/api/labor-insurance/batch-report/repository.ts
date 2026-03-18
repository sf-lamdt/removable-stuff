/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockBatchReportRepository from './mock-repository'
import type { GetBatchReportRequestDTO, GetBatchReportResponseDTO } from './types'

export interface BatchReportRepository {
  getBatchReport: (
    params?: GetBatchReportRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetBatchReportResponseDTO>
}

const createBatchReportRepository = (): BatchReportRepository => {
  const client = new BaseHttpClient()

  const getBatchReport = async (
    params?: GetBatchReportRequestDTO,
    signal?: AbortSignal
  ): Promise<GetBatchReportResponseDTO> => {
    const response = await client.request<GetBatchReportResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.LABOR_INSURANCE_BATCH_REPORT,
      params,
      signal
    })
    return response.data
  }

  return { getBatchReport }
}

export default isMockEnabled() ? createMockBatchReportRepository : createBatchReportRepository
