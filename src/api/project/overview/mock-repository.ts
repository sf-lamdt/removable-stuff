import { mockDelay } from '@/common/utils/mock'
import type { ProjectOverviewRepository } from './repository'
import { mockProjectOverviewDraft } from './mock-data'

const createMockProjectOverviewRepository = (): ProjectOverviewRepository => ({
  getOverview: async () => {
    await mockDelay()
    return mockProjectOverviewDraft
  },
})

export default createMockProjectOverviewRepository
