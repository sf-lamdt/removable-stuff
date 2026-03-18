import { mockDelay } from '@/common/utils/mock'
import type { RaMastersRepository } from './repository'
import { mockGetRaMastersHazardsResponse } from './mock-data'

const createMockRaMastersRepository = (): RaMastersRepository => ({
  getRaMasters: async () => {
    await mockDelay()
    return mockGetRaMastersHazardsResponse
  },
})

export default createMockRaMastersRepository
