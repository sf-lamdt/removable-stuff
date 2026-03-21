/**
 * USECASE — Logout (API-01-02)
 *
 * Thin passthrough — no DTO mapping (204 No Content).
 * Kept per architecture rule: never skip the usecase layer.
 */

import type { UseCase } from '@/common/interface/usecase'
import type { LogoutRepository } from '@/api/auth/logout/repository'

const createLogoutUseCase = (repo: LogoutRepository): UseCase<void, void> => {
  const execute = async (): Promise<void> => {
    await repo.logout()
  }

  return { execute }
}

export default createLogoutUseCase
