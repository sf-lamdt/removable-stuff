/**
 * DEV ONLY -- Mock repository for project overview.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { ProjectOverviewRepository } from './repository'
import { mockProjectOverviewMap, mockDefaultProjectOverview } from './mock-data'

const createMockProjectOverviewRepository = (): ProjectOverviewRepository => ({
  getOverview: async (id) => {
    await mockDelay()
    // TODO: MOCK
    const data = mockProjectOverviewMap[id] ?? mockDefaultProjectOverview
    return {
      ...data,
      version_history: data.version_history.map((v) => ({ ...v }))
    }
  }
})

export default createMockProjectOverviewRepository
