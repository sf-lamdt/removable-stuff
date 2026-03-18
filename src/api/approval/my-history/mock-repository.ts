import { mockDelay } from '@/common/utils/mock'
import type { MyApprovalHistoryRepository } from './repository'
import { mockGetMyApprovalHistoryResponse } from './mock-data'

const createMockMyApprovalHistoryRepository = (): MyApprovalHistoryRepository => ({
  getMyHistory: async () => {
    await mockDelay()
    return mockGetMyApprovalHistoryResponse
  },
})

export default createMockMyApprovalHistoryRepository
