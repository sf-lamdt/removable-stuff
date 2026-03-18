import { mockDelay } from '@/common/utils/mock'
import type { SsoRepository } from './repository'
import { mockSsoLoginSO } from './mock-data'

const createMockSsoRepository = (): SsoRepository => ({
  ssoLogin: async () => {
    await mockDelay()
    return mockSsoLoginSO
  },
})

export default createMockSsoRepository
