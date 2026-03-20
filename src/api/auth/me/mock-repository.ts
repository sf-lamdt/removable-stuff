/**
 * DEV ONLY -- Mock repository for current user (API-01-04).
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { CurrentUserRepository } from './repository'
import { mockCurrentUserDefault } from './mock-data'

const createMockCurrentUserRepository = (): CurrentUserRepository => ({
  getCurrentUser: async () => {
    await mockDelay()
    // TODO: MOCK
    return { ...mockCurrentUserDefault }
  }
})

export default createMockCurrentUserRepository
