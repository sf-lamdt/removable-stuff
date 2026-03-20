/**
 * DEV ONLY -- Mock repository for logout (API-01-02).
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { LogoutRepository } from './repository'

const createMockLogoutRepository = (): LogoutRepository => ({
  logout: async () => {
    await mockDelay()
    // TODO: MOCK — 204 No Content, no response body
  }
})

export default createMockLogoutRepository
