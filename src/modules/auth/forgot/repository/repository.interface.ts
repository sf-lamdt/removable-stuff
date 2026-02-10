import type { ForgotPasswordPayload, ForgotPasswordResponse } from '../entities/entities'

export interface ForgotPasswordRepository {
  sendReset: (payload: ForgotPasswordPayload) => Promise<ForgotPasswordResponse>
}
