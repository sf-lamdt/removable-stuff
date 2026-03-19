/**
 * DEV ONLY -- Mock repository for project create.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { CreateProjectRepository } from './repository'
import { mockCreateProjectData } from './mock-data'

const createMockCreateProjectRepository = (): CreateProjectRepository => ({
  createProject: async (_params) => {
    await mockDelay()
    // TODO: MOCK
    return { ...mockCreateProjectData }
  }
})

export default createMockCreateProjectRepository
