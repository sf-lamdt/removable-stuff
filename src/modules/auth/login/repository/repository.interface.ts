import type { LoginPayload, LoginResponse } from '../entities/entities'

export interface LoginRepository {
  login: (params: LoginPayload) => Promise<LoginResponse>
}
