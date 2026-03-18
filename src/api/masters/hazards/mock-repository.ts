import { mockDelay } from '@/common/utils/mock'
import type { HazardsRepository } from './repository'
import { mockGetHazardsResponse } from './mock-data'

const createMockHazardsRepository = (): HazardsRepository => ({
  getHazards: async () => {
    await mockDelay()
    return mockGetHazardsResponse
  },
})

export default createMockHazardsRepository
