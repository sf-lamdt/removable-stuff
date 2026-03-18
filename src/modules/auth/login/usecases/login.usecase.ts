/**
 * USECASE
 *
 * Encapsulates business logic for the login feature.
 * Responsibilities:
 * - Receive repository via dependency injection — never instantiate repo here
 * - Orchestrate domain logic across one or more repositories if needed
 * - Return plain data only
 */

import type { UseCase } from '@/common/interface/usecase'
import type { User } from '@/common/entities/user.entities'
import type { AuthToken } from '@/common/entities/auth.entities'
import type { LoginParams, LoginDTO } from '@/api/auth/login/types'
import type { LoginRepository } from '@/api/auth/login/repository'
import type { LoginResult } from '../entities/entities'

function mapToLoginResult(dto: LoginDTO): LoginResult {
  // Map user identity fields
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

  // Map session credentials
  const auth: AuthToken = {
    accessToken: dto.accessToken,
    refreshToken: dto.refreshToken,
    expiresIn: dto.expiresIn
  }

  return { user, auth }
}

const createLoginUseCase = (
  loginRepository: LoginRepository
): UseCase<LoginParams, LoginResult> => {
  const execute = async (params: LoginParams, signal?: AbortSignal): Promise<LoginResult> => {
    const dto = await loginRepository.login(params, signal)
    return mapToLoginResult(dto)
  }

  return { execute }
}

export default createLoginUseCase
