import { mockDelay } from '@/common/utils/mock'
import type { LogoutRepository } from './repository'

const createMockLogoutRepository = (): LogoutRepository => ({
  logout: async () => {
    await mockDelay()
  },
})

export default createMockLogoutRepository
