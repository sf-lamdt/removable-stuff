/**
 * DEV ONLY -- Mock repository for refresh token (API-01-03).
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { RefreshTokenRepository } from './repository'
import { mockRefreshTokenData } from './mock-data'

const createMockRefreshTokenRepository = (): RefreshTokenRepository => ({
  refreshToken: async (_params) => {
    await mockDelay()
    // TODO: MOCK
    return { ...mockRefreshTokenData }
  }
})

export default createMockRefreshTokenRepository
