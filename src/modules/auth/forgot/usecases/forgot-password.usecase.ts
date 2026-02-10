import type { UseCase } from '@/common/interface/usecase'
import type { ForgotPasswordPayload, ForgotPasswordResponse } from '../entities/entities'
import type { ForgotPasswordRepository } from '../repository/repository.interface'

const createForgotPasswordUseCase = (
  repository: ForgotPasswordRepository
): UseCase<ForgotPasswordPayload, ForgotPasswordResponse> => {
  const execute = async (payload: ForgotPasswordPayload): Promise<ForgotPasswordResponse> => {
    return repository.sendReset(payload)
  }

  return { execute }
}

export default createForgotPasswordUseCase
