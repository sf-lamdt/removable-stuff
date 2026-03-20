/**
 * USECASE — Fetch Current User (API-01-04)
 *
 * Maps DTO to domain AppShellUser entity.
 */

import type { UseCase } from '@/common/interface/usecase'
import type { CurrentUserRepository } from '@/api/auth/me/repository'
import type { AppShellUser } from '../entities/entities'
import { mapDtoToAppShellUser } from '../entities/entities'

const createFetchCurrentUserUseCase = (
  repo: CurrentUserRepository
): UseCase<void, AppShellUser> => {
  const execute = async (): Promise<AppShellUser> => {
    const dto = await repo.getCurrentUser()
    return mapDtoToAppShellUser(dto)
  }

  return { execute }
}

export default createFetchCurrentUserUseCase
