import { mockDelay } from '@/common/utils/mock'
import type { PendingApprovalsRepository } from './repository'
import { mockGetPendingApprovalsResponse } from './mock-data'

const createMockPendingApprovalsRepository = (): PendingApprovalsRepository => ({
  getPendingApprovals: async () => {
    await mockDelay()
    return mockGetPendingApprovalsResponse
  },
})

export default createMockPendingApprovalsRepository
