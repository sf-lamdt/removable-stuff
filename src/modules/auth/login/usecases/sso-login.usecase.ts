/**
 * USECASE — SSO Login (API-01-01)
 *
 * Maps SsoLoginResponseDTO → LoginResult (User + AuthToken).
 * Role code mapping: API user_role → internal ROLE_CODES for route guards.
 */

import type { UseCase } from '@/common/interface/usecase'
import type { User } from '@/common/entities/user.entities'
import type { AuthToken } from '@/common/entities/auth.entities'
import { ROLE_CODES } from '@/common/const/constants'
import type { SsoLoginRequestDTO, SsoLoginResponseDTO } from '@/api/auth/sso-login/types'
import type { SsoLoginRepository } from '@/api/auth/sso-login/repository'
import type { LoginResult } from '../entities/entities'

// Map API user_role values → internal ROLE_CODES used by route guards and store
const API_ROLE_TO_CODE: Record<string, string> = {
  CPIC: ROLE_CODES.INPUT_USER,
  CM: ROLE_CODES.CONSTRUCTION_MANAGER,
  APPROVER: ROLE_CODES.APPROVER,
  SO: ROLE_CODES.OFFICER,
  GA: ROLE_CODES.AFFAIRS,
  ADMIN: ROLE_CODES.ADMINISTRATOR
}

// Map API user_role values → Japanese display label
const API_ROLE_TO_DISPLAY: Record<string, string> = {
  CPIC: '工事担当者',
  CM: '工事責任者',
  APPROVER: '承認者',
  SO: '工事安全',
  GA: '総務',
  ADMIN: '管理者'
}

function mapToLoginResult(dto: SsoLoginResponseDTO): LoginResult {
  const user: User = {
    userId: dto.user.user_id,
    email: dto.user.email,
    fullName: dto.user.full_name,
    roles: [API_ROLE_TO_CODE[dto.user.user_role] ?? dto.user.user_role],
    roleDisplay: API_ROLE_TO_DISPLAY[dto.user.user_role] ?? dto.user.user_role,
    departmentCode: dto.user.dept_code,
    departmentName: dto.user.dept_name,
    redirectTo: dto.redirect_url
  }

  const auth: AuthToken = {
    accessToken: dto.access_token,
    refreshToken: dto.refresh_token,
    expiresIn: dto.expires_in
  }

  return { user, auth }
}

const createSsoLoginUseCase = (
  ssoLoginRepository: SsoLoginRepository
): UseCase<SsoLoginRequestDTO, LoginResult> => {
  const execute = async (params: SsoLoginRequestDTO): Promise<LoginResult> => {
    const dto = await ssoLoginRepository.ssoLogin(params)
    return mapToLoginResult(dto)
  }

  return { execute }
}

export default createSsoLoginUseCase
