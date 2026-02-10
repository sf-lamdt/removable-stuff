import { LoginRequest } from '../network/login.request'
import type { LoginPayload, LoginResponse } from '../entities/entities'
import type { LoginRepository } from './repository.interface'
import { LoginHttpClient } from '../network/login.http-client'

const createLoginRepository = (): LoginRepository => {
  const httpClient = new LoginHttpClient()

  const login = async (params: LoginPayload): Promise<LoginResponse> => {
    return {
      id: 1,
      email: 'demo_user@gmail.com',
      token: 'demo_token_123',
      roles: ['INPUT_USER'],
      phone: '03-1234-5678',
      fullName: '山田太郎'
    }
    const request = new LoginRequest(params)
    const response = await httpClient.request<LoginResponse>(request)

    return response.data
  }

  return { login }
}

export default createLoginRepository
