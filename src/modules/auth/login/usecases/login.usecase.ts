/**
 * USECASE
 *
 * Encapsulates business logic for the login feature.
 * Responsibilities:
 * - Receive repository via dependency injection — never instantiate repo here
 * - Orchestrate domain logic across one or more repositories if needed
 * - Return plain data only
 *
 * STRICTLY FORBIDDEN:
 * - Pinia store (useXxxStore)
 * - localStorage / sessionStorage
 * - Vue Router
 * - Any Vue or browser API
 *
 * [AI AGENT] When generating a new module:
 * - Always inject repository as a parameter — createXxxUseCase(repo: XxxRepository)
 * - If no business logic exists, delegate directly to repo — do not skip the usecase layer
 * - Input  → UseCase<Input, Output> must match the repo method signature
 * - Output → XxxResult or a transformed domain type — never a raw DTO
 * - If business logic is needed (e.g. role checks, data enrichment), add it here before returning
 */

import type { UseCase } from '@/common/interface/usecase'
import type { LoginPayload } from '../entities/entities'
import type { LoginRepository, LoginResult } from '../repository/repository.interface'

const createLoginUseCase = (
  loginRepository: LoginRepository
): UseCase<LoginPayload, LoginResult> => {
  const execute = async (params: LoginPayload): Promise<LoginResult> => {
    // Currently no business logic beyond the data fetch
    // Future: add role validation, redirect rules, or multi-repo orchestration here
    return await loginRepository.login(params)
  }

  return { execute }
}

export default createLoginUseCase