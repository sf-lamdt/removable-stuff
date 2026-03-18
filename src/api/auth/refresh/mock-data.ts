import type { RefreshResponseDTO } from './types'

// ==================== Refresh Token ====================

export const mockRefreshResponse: RefreshResponseDTO = {
  accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.refreshed-mock-access-token',
  refreshToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.refreshed-mock-refresh-token',
  tokenType: 'Bearer',
  expiresIn: 3600,
}
