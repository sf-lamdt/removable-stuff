import type { AxiosResponse } from 'axios'
import { BaseHttpClient } from '@/common/network/base-http-client'
import type { HttpResponse } from '@/common/network/types'
import type { LoginResponse } from '../entities/entities'

interface LoginApiResponse {
  results: LoginResponse
}

// Dedicated client for login to unwrap API payloads consistently.
export class LoginHttpClient extends BaseHttpClient {
  protected override transform<TResponse>(
    response: AxiosResponse<TResponse>
  ): HttpResponse<TResponse> {
    const payload = response.data as unknown as LoginApiResponse
    return {
      data: payload.results as unknown as TResponse,
      status: response.status
    }
  }
}
