/**
 * DEV ONLY -- Mock data for refresh token (API-01-03).
 * REMOVE or tree-shake before production deployment.
 */
import type { RefreshTokenResponseDTO } from './types'

export const mockRefreshTokenData: RefreshTokenResponseDTO = { // TODO: MOCK
  access_token: 'eyJhbGciOiJSUzI1NiIs_mock_refreshed',
  refresh_token: 'rt_newtoken_mock_001',
  token_type: 'Bearer',
  expires_in: 1800
}
