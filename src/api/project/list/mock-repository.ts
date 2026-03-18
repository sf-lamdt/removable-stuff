import { mockDelay } from '@/common/utils/mock'
import type { ProjectListRepository } from './repository'
import { mockProjectListResponse } from './mock-data'

const createMockProjectListRepository = (): ProjectListRepository => ({
  fetchProjects: async () => {
    await mockDelay()
    return mockProjectListResponse
  },
})

export default createMockProjectListRepository
