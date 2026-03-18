import { mockDelay } from '@/common/utils/mock'
import type { ProjectCopyRepository } from './repository'
import { mockCopyProjectResponse } from './mock-data'

const createMockProjectCopyRepository = (): ProjectCopyRepository => ({
  copyProject: async () => {
    await mockDelay()
    return mockCopyProjectResponse
  },
})

export default createMockProjectCopyRepository
