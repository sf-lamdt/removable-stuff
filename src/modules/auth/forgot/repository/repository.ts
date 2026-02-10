import { BaseHttpClient } from '@/common/network/base-http-client'
import { ForgotPasswordRequest } from '../network/forgot.request'
import type { ForgotPasswordPayload, ForgotPasswordResponse } from '../entities/entities'
import type { ForgotPasswordRepository } from './repository.interface'

interface ForgotPasswordApiResponse {
  message: string
}

const createForgotPasswordRepository = (): ForgotPasswordRepository => {
  const httpClient = new BaseHttpClient()

  const sendReset = async (payload: ForgotPasswordPayload): Promise<ForgotPasswordResponse> => {
    const request = new ForgotPasswordRequest(payload)
    const response = await httpClient.request<ForgotPasswordApiResponse>(request)
    return { message: response.data.message }
  }

  return { sendReset }
}

export default createForgotPasswordRepository
