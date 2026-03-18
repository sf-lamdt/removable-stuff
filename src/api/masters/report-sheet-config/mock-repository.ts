import { mockDelay } from '@/common/utils/mock'
import type { ReportSheetConfigRepository } from './repository'
import { mockGetReportSheetConfigResponse } from './mock-data'

const createMockReportSheetConfigRepository = (): ReportSheetConfigRepository => ({
  getReportSheetConfig: async () => {
    await mockDelay()
    return mockGetReportSheetConfigResponse
  },
})

export default createMockReportSheetConfigRepository
