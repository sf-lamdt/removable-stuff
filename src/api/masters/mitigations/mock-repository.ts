import { mockDelay } from '@/common/utils/mock'
import type { MitigationsRepository } from './repository'
import { mockGetMitigationsResponse } from './mock-data'

const createMockMitigationsRepository = (): MitigationsRepository => ({
  getMitigations: async () => {
    await mockDelay()
    return mockGetMitigationsResponse
  },
})

export default createMockMitigationsRepository
