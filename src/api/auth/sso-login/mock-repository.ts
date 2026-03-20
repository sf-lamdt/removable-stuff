/**
 * DEV ONLY -- Mock repository for SSO login (API-01-01).
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { SsoLoginRepository } from './repository'
import { mockSsoLoginDefault } from './mock-data'

const createMockSsoLoginRepository = (): SsoLoginRepository => ({
  ssoLogin: async (_params) => {
    await mockDelay()
    // TODO: MOCK
    return { ...mockSsoLoginDefault }
  }
})

export default createMockSsoLoginRepository
