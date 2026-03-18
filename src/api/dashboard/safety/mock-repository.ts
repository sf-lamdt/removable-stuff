import { mockDelay } from '@/common/utils/mock'
import type { SafetyDashboardRepository } from './repository'
import { mockSafetyDashboardResponse } from './mock-data'

const createMockSafetyDashboardRepository = (): SafetyDashboardRepository => ({
  getSafetyDashboard: async () => {
    await mockDelay()
    return mockSafetyDashboardResponse
  },
})

export default createMockSafetyDashboardRepository
