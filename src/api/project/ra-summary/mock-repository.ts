/**
 * DEV ONLY -- Mock repository for ra-summary.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { RaSummaryRepository } from './repository'
import { mockGetRaSummaryData, mockSetRaModeData } from './mock-data'

const createMockRaSummaryRepository = (): RaSummaryRepository => ({
  getRaSummary: async (_id, _v) => {
    await mockDelay()
    return mockGetRaSummaryData
  },
  setRaMode: async (_id, _v, _body) => {
    await mockDelay()
    return mockSetRaModeData
  },
})

export default createMockRaSummaryRepository
