/**
 * DEV ONLY -- Mock repository for SSO login (API-01-01).
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { SsoLoginRepository } from './repository'
import type { SsoLoginRequestDTO } from './types'
import { mockSsoLoginByRole, mockSsoLoginDefault } from './mock-data'

const createMockSsoLoginRepository = (): SsoLoginRepository => ({
  ssoLogin: async (params: SsoLoginRequestDTO) => {
    console.log('[MOCK] ssoLogin params:', params)
    await mockDelay()
    // TODO: MOCK
    // Parse "mock.{ROLE}" from saml_response to select the role-specific response
    const roleKey = params.saml_response.startsWith('mock:')
      ? params.saml_response.slice(5).toUpperCase()
      : ''
    return { ...(mockSsoLoginByRole[roleKey] ?? mockSsoLoginDefault) }
  }
})

export default createMockSsoLoginRepository
