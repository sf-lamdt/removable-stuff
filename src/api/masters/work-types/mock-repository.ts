import { mockDelay } from '@/common/utils/mock'
import type { WorkTypesRepository } from './repository'
import { mockGetWorkTypesResponse } from './mock-data'

const createMockWorkTypesRepository = (): WorkTypesRepository => ({
  getWorkTypes: async () => {
    await mockDelay()
    return mockGetWorkTypesResponse
  },
})

export default createMockWorkTypesRepository
