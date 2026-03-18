import { mockDelay } from '@/common/utils/mock'
import type { LaborInsuranceDashboardRepository } from './repository'
import { mockLaborInsuranceDashboardResponse } from './mock-data'

const createMockLaborInsuranceDashboardRepository = (): LaborInsuranceDashboardRepository => ({
  getLaborInsuranceDashboard: async () => {
    await mockDelay()
    return mockLaborInsuranceDashboardResponse
  },
})

export default createMockLaborInsuranceDashboardRepository
