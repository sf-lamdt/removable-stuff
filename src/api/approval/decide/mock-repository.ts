import { mockDelay } from '@/common/utils/mock'
import type { ApprovalDecideRepository } from './repository'
import { mockApproveDecisionResponse, mockRejectDecisionResponse } from './mock-data'

const createMockApprovalDecideRepository = (): ApprovalDecideRepository => ({
  approve: async () => {
    await mockDelay()
    return mockApproveDecisionResponse
  },
  reject: async () => {
    await mockDelay()
    return mockRejectDecisionResponse
  },
})

export default createMockApprovalDecideRepository
