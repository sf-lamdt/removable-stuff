import { mockDelay } from '@/common/utils/mock'
import type { BatchReportRepository } from './repository'
import { mockGetBatchReportResponse } from './mock-data'

const createMockBatchReportRepository = (): BatchReportRepository => ({
  getBatchReport: async () => {
    await mockDelay()
    return mockGetBatchReportResponse
  },
})

export default createMockBatchReportRepository
