import { mockDelay } from '@/common/utils/mock'
import type { InsuranceProjectsRepository } from './repository'
import { mockGetInsuranceProjectsResponse } from './mock-data'

const createMockInsuranceProjectsRepository = (): InsuranceProjectsRepository => ({
  getInsuranceProjects: async () => {
    await mockDelay()
    return mockGetInsuranceProjectsResponse
  },
})

export default createMockInsuranceProjectsRepository
