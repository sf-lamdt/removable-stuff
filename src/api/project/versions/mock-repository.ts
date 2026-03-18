import { mockDelay } from '@/common/utils/mock'
import type { ProjectVersionsRepository } from './repository'
import { mockVersionList, mockCreateVersion } from './mock-data'

const createMockProjectVersionsRepository = (): ProjectVersionsRepository => ({
  getVersions: async () => {
    await mockDelay()
    return mockVersionList
  },
  createVersion: async () => {
    await mockDelay()
    return mockCreateVersion
  },
})

export default createMockProjectVersionsRepository
