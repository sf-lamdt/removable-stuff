/**
 * USECASE — Refresh Token (API-01-03)
 *
 * Thin passthrough — no DTO mapping needed.
 * Kept per architecture rule: never skip the usecase layer.
 */

import type { UseCase } from '@/common/interface/usecase'
import type { RefreshTokenRepository } from '@/api/auth/refresh/repository'
import type { RefreshTokenResponseDTO } from '@/api/auth/refresh/types'

const createRefreshTokenUseCase = (
  repo: RefreshTokenRepository
): UseCase<void, RefreshTokenResponseDTO> => {
  const execute = async (): Promise<RefreshTokenResponseDTO> => {
    return repo.refreshToken()
  }

  return { execute }
}

export default createRefreshTokenUseCase
