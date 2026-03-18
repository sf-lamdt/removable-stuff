import { mockDelay } from '@/common/utils/mock'
import type { MeRepository } from './repository'
import { mockCurrentUserSO } from './mock-data'

const createMockMeRepository = (): MeRepository => ({
  getCurrentUser: async () => {
    await mockDelay()
    return mockCurrentUserSO
  },
})

export default createMockMeRepository
