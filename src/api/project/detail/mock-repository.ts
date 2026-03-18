import { mockDelay } from '@/common/utils/mock'
import type { ProjectDetailRepository } from './repository'
import { mockProjectDetail } from './mock-data'

const createMockProjectDetailRepository = (): ProjectDetailRepository => ({
  getDetail: async () => {
    await mockDelay()
    return mockProjectDetail
  },
})

export default createMockProjectDetailRepository
