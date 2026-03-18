import { mockDelay } from '@/common/utils/mock'
import type { MasterUsersRepository } from './repository'
import { mockSearchUsersResponse } from './mock-data'

const createMockMasterUsersRepository = (): MasterUsersRepository => ({
  searchUsers: async () => {
    await mockDelay()
    return mockSearchUsersResponse
  },
})

export default createMockMasterUsersRepository
