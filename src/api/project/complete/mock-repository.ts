import { mockDelay } from '@/common/utils/mock'
import type { ProjectCompleteRepository } from './repository'
import { mockCompleteProject } from './mock-data'

const createMockProjectCompleteRepository = (): ProjectCompleteRepository => ({
  completeProject: async () => {
    await mockDelay()
    return mockCompleteProject
  },
})

export default createMockProjectCompleteRepository
