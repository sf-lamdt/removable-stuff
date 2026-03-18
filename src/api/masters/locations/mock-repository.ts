import { mockDelay } from '@/common/utils/mock'
import type { LocationsRepository } from './repository'
import { mockSearchLocationsResponse } from './mock-data'

const createMockLocationsRepository = (): LocationsRepository => ({
  searchLocations: async () => {
    await mockDelay()
    return mockSearchLocationsResponse
  },
})

export default createMockLocationsRepository
