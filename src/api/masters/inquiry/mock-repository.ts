import { mockDelay } from '@/common/utils/mock'
import type { MasterInquiryRepository } from './repository'
import { mockGetMasterInquiryResponse } from './mock-data'

const createMockMasterInquiryRepository = (): MasterInquiryRepository => ({
  getMasterInquiry: async () => {
    await mockDelay()
    return mockGetMasterInquiryResponse
  },
})

export default createMockMasterInquiryRepository
