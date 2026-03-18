import { mockDelay } from '@/common/utils/mock'
import type { RaPreconditionsRepository } from './repository'
import { mockGetRaPreconditions, mockSaveRaPreconditions } from './mock-data'

const createMockRaPreconditionsRepository = (): RaPreconditionsRepository => ({
  getPreconditions: async () => {
    await mockDelay()
    return mockGetRaPreconditions
  },
  savePreconditions: async () => {
    await mockDelay()
    return mockSaveRaPreconditions
  },
})

export default createMockRaPreconditionsRepository
