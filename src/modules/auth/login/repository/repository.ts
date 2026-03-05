/**
 * REPOSITORY
 *
 * The only layer that knows both the HTTP contract and domain entities.
 * Responsibilities:
 * - Call BaseHttpClient directly — do NOT subclass BaseHttpClient per module
 * - Type request generic with the DTO: client.request<LoginDTO>(...)
 * - Map every DTO field to domain entity fields explicitly — never spread or return raw data
 * - Return domain entities only, never DTOs
 * - No side effects (no store, no localStorage, no router)
 *
 * Error handling:
 * - HttpErrors from client.request() bubble up naturally — do not catch here
 * - Mapping is type-safe because LoginDTO is explicit — missing fields cause compile errors
 *
 * [AI AGENT] When generating a new module:
 * 1. Import BaseHttpClient, HttpMethod, API_URLS
 * 2. Instantiate client once inside the factory — not per method call
 * 3. Build HttpRequest as a plain object literal — no separate Request class needed
 * 4. Always type the generic: client.request<XxxDTO>(...)
 * 5. Map response.data fields to entity fields explicitly — never do: entity = response.data
 * 6. If multiple concerns, map each separately and return as XxxResult
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { User } from '@/common/entities/user.entities'
import type { AuthToken } from '@/common/entities/auth.entities'
import type { LoginPayload, LoginDTO } from '../entities/entities'
import type { LoginRepository, LoginResult } from './repository.interface'

const createLoginRepository = (): LoginRepository => {
  // Instantiate once per factory call — not inside individual methods
  const client = new BaseHttpClient()

  const login = async (params: LoginPayload): Promise<LoginResult> => {
    const response = await client.request<LoginDTO>({
      method: HttpMethod.POST,
      path: API_URLS.AUTH_LOGIN,
      data: params
    })

    const dto = response.data

    // Map user identity fields
    // dto.user.role is a single string from API — wrapped in array for app-wide flexibility
    const user: User = {
      userId: dto.user.userId,
      fullName: dto.user.fullName,
      email: dto.user.email,
      roles: [dto.user.role],
      roleDisplay: dto.user.roleDisplay,
      departmentCode: dto.user.departmentCode,
      departmentName: dto.user.departmentName,
      redirectTo: dto.user.redirectTo
    }

    // Map session credentials separately — different lifecycle from user identity
    const auth: AuthToken = {
      accessToken: dto.accessToken,
      refreshToken: dto.refreshToken,
      expiresIn: dto.expiresIn
    }

    return { user, auth }
  }

  return { login }
}

export default createLoginRepository