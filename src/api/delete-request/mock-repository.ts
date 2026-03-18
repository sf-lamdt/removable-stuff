import { mockDelay } from '@/common/utils/mock'
import type { DeleteRequestRepository } from './repository'
import {
  mockDeleteRequestResponse,
  mockStage1ApproveResponse,
  mockStage1RejectResponse,
  mockStage2ApproveResponse,
  mockStage2RejectResponse,
} from './mock-data'

const createMockDeleteRequestRepository = (): DeleteRequestRepository => ({
  requestDelete: async () => {
    await mockDelay()
    return mockDeleteRequestResponse
  },
  approveStage1: async () => {
    await mockDelay()
    return mockStage1ApproveResponse
  },
  rejectStage1: async () => {
    await mockDelay()
    return mockStage1RejectResponse
  },
  approveStage2: async () => {
    await mockDelay()
    return mockStage2ApproveResponse
  },
  rejectStage2: async () => {
    await mockDelay()
    return mockStage2RejectResponse
  },
})

export default createMockDeleteRequestRepository
