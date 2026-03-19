/**
 * DEV ONLY -- Mock repository for ra-preconditions.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { RaPreconditionsRepository } from './repository'
import { mockGetRaPreconditionsData, mockSaveRaPreconditionsData } from './mock-data'

const createMockRaPreconditionsRepository = (): RaPreconditionsRepository => ({
  getRaPreconditions: async (_id, _v) => {
    await mockDelay()
    return mockGetRaPreconditionsData
  },
  saveRaPreconditions: async (_id, _v, _body) => {
    await mockDelay()
    return mockSaveRaPreconditionsData
  },
})

export default createMockRaPreconditionsRepository
