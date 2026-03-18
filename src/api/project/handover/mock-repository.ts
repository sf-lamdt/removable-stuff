import { mockDelay } from '@/common/utils/mock'
import type { ProjectHandoverRepository } from './repository'
import { mockHandoverResponse } from './mock-data'

const createMockProjectHandoverRepository = (): ProjectHandoverRepository => ({
  handover: async () => {
    await mockDelay()
    return mockHandoverResponse
  },
})

export default createMockProjectHandoverRepository
