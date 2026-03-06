/**
 * Module domain types - owned by this feature module
 */

import type { User } from '@/common/entities/user.entities'
import type { AuthToken } from '@/common/entities/auth.entities'

// ==================== Results ====================

export interface LoginResult {
  user: User
  auth: AuthToken
}
