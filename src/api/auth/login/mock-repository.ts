import { mockDelay } from '@/common/utils/mock'
import type { LoginRepository } from './repository'
import { mockLoginSO } from './mock-data'

const createMockLoginRepository = (): LoginRepository => ({
  login: async () => {
    await mockDelay()
    return mockLoginSO
  },
})

export default createMockLoginRepository
