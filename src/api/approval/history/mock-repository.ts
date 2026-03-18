import { mockDelay } from '@/common/utils/mock'
import type { ApprovalHistoryRepository } from './repository'
import { mockApprovalHistoryResponse } from './mock-data'

const createMockApprovalHistoryRepository = (): ApprovalHistoryRepository => ({
  getHistory: async () => {
    await mockDelay()
    return mockApprovalHistoryResponse
  },
})

export default createMockApprovalHistoryRepository
