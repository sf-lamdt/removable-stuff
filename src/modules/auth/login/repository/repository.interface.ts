/**
 * REPOSITORY INTERFACE
 *
 * Defines the data access contract for the login feature.
 * - Usecase depends on this interface, never on the concrete implementation (DI)
 * - Input  → always the module's Payload type
 * - Output → always domain entities, never raw DTOs
 *
 * LoginResult wraps two separate domain concerns returned by the login API:
 * - user  → identity and profile data, stored in Pinia
 * - auth  → session credentials, persisted to localStorage
 * Kept separate because they have different lifecycles and consumers.
 *
 * [AI AGENT] When generating a new module:
 * - If API returns a single concern → return the entity directly
 * - If API returns multiple concerns → define a XxxResult type here
 * - Never expose DTO types (e.g. LoginDTO) in this interface
 */

import type { User } from '@/common/entities/user.entities'
import type { AuthToken } from '@/common/entities/auth.entities'
import type { LoginPayload } from '../entities/entities'

export interface LoginResult {
  user: User
  auth: AuthToken
}

export interface LoginRepository {
  login: (params: LoginPayload) => Promise<LoginResult>
}