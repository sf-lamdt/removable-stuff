import { mockDelay } from '@/common/utils/mock'
import type { CreateProjectRepository } from './repository'
import { mockCreateProjectResponse } from './mock-data'

const createMockCreateProjectRepository = (): CreateProjectRepository => ({
  createProject: async () => {
    await mockDelay()
    return mockCreateProjectResponse
  },
})

export default createMockCreateProjectRepository
