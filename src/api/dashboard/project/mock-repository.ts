import { mockDelay } from '@/common/utils/mock'
import type { ProjectDashboardRepository } from './repository'
import { mockProjectDashboardResponse } from './mock-data'

const createMockProjectDashboardRepository = (): ProjectDashboardRepository => ({
  getProjectDashboard: async () => {
    await mockDelay()
    return mockProjectDashboardResponse
  },
})

export default createMockProjectDashboardRepository
