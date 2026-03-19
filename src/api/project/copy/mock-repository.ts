/**
 * DEV ONLY -- Mock repository for project copy.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { CopyProjectRepository } from './repository'
import { mockCopyProjectData } from './mock-data'

const createMockCopyProjectRepository = (): CopyProjectRepository => ({
  copyProject: async (id) => {
    await mockDelay()
    // TODO: MOCK
    return {
      ...mockCopyProjectData,
      source_project_code: id.replace('PRJ-2025-', '25-')
    }
  }
})

export default createMockCopyProjectRepository
