import { mockDelay } from '@/common/utils/mock'
import type { SubmitApprovalRepository } from './repository'
import { mockSubmitApprovalResponse } from './mock-data'

const createMockSubmitApprovalRepository = (): SubmitApprovalRepository => ({
  submit: async () => {
    await mockDelay()
    return mockSubmitApprovalResponse
  },
})

export default createMockSubmitApprovalRepository
