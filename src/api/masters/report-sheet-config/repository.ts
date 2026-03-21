import { isMockEnabled } from '@/common/utils/mock'
import createMockReportSheetConfigRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetReportSheetConfigRequestDTO, GetReportSheetConfigResponseDTO } from './types'

export interface ReportSheetConfigRepository {
  getReportSheetConfig: (params: GetReportSheetConfigRequestDTO) => Promise<GetReportSheetConfigResponseDTO>
}

const createReportSheetConfigRepository = (): ReportSheetConfigRepository => {
  const client = new BaseHttpClient()

  const getReportSheetConfig = async (
    params: GetReportSheetConfigRequestDTO
  ): Promise<GetReportSheetConfigResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().getReportSheetConfig(params)

    const response = await client.request<GetReportSheetConfigResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_REPORT_SHEET_CONFIG,
      params
    })
    return response.data
  }

  return { getReportSheetConfig }
}

export default isMockEnabled() ? createMockReportSheetConfigRepository : createReportSheetConfigRepository
