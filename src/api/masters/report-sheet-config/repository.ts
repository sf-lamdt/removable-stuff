/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetReportSheetConfigRequestDTO, GetReportSheetConfigResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockReportSheetConfigRepository from './mock-repository'

export interface ReportSheetConfigRepository {
  getReportSheetConfig: (
    params?: GetReportSheetConfigRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetReportSheetConfigResponseDTO>
}

const createReportSheetConfigRepository = (): ReportSheetConfigRepository => {
  const client = new BaseHttpClient()

  const getReportSheetConfig = async (
    params?: GetReportSheetConfigRequestDTO,
    signal?: AbortSignal
  ): Promise<GetReportSheetConfigResponseDTO> => {
    const response = await client.request<GetReportSheetConfigResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_REPORT_SHEET_CONFIG,
      params,
      signal
    })

    return response.data
  }

  return { getReportSheetConfig }
}

export default isMockEnabled() ? createMockReportSheetConfigRepository : createReportSheetConfigRepository
