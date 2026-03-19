/**
 * DEV ONLY -- Mock repository for project delete.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { DeleteProjectRepository } from './repository'

const createMockDeleteProjectRepository = (): DeleteProjectRepository => ({
  deleteProject: async (_id) => {
    await mockDelay()
    // TODO: MOCK — 204 No Content
  }
})

export default createMockDeleteProjectRepository
