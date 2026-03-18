import { mockDelay } from '@/common/utils/mock'
import type { RefreshRepository } from './repository'
import { mockRefreshResponse } from './mock-data'

const createMockRefreshRepository = (): RefreshRepository => ({
  refresh: async () => {
    await mockDelay()
    return mockRefreshResponse
  },
})

export default createMockRefreshRepository
