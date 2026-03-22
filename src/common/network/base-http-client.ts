import axiosInstance from '@/config/api'
import type { AxiosResponse } from 'axios'
import { HttpMethod } from './types'
import type { HttpRequest, HttpResponse } from './types'
import { ApiError, toAppError } from '@/common/errors/error.types'

// ─── Types ──────────────────────────────────────────────

type ApiEnvelope<T> = {
  status: string
  code: number
  message: string
  data: T
  meta?: {
    page: number
    page_size: number
    total_items: number
    total_pages: number
  }
}

// ─── Base Class ─────────────────────────────────────────

export class BaseHttpClient {
  async request<TResponse>(request: HttpRequest): Promise<HttpResponse<TResponse>> {
    try {
      const isGet = request.method === HttpMethod.GET

      const axiosResponse: AxiosResponse = await axiosInstance.request({
        url: request.path,
        method: request.method,
        params: isGet ? request.params : undefined,
        data: !isGet ? request.data : undefined,
        headers: request.headers,
        signal: request.signal
      })

      const { data, status, meta } = this.unwrapEnvelope<TResponse>(axiosResponse)
      const responseForTransform = { ...axiosResponse, data, status, meta } as AxiosResponse<TResponse>
      return this.transform(responseForTransform)
    } catch (error) {
      // Axios interceptor errors → already AppError, re-thrown as-is
      // unwrapEnvelope errors → thrown AFTER axios (not intercepted), need toAppError
      throw toAppError(error)
    }
  }

  protected transform<TResponse>(response: AxiosResponse<TResponse> & { meta?: ApiEnvelope<TResponse>['meta'] }): HttpResponse<TResponse> {
    return {
      data: response.data,
      status: response.status,
      meta: response.meta
    }
  }

  private unwrapEnvelope<T>(response: AxiosResponse): {
    data: T
    status: number
    meta?: ApiEnvelope<T>['meta']
  } {
    const body = response.data as ApiEnvelope<T>

    if (body && typeof body === 'object' && 'data' in body) {
      if (body.status !== 'success') {
        throw new ApiError({
          message: body.message ?? 'Request failed',
          statusCode: body.code ?? response.status,
          cause: response
        })
      }
      // I HATE THIS APPROACH BUT IT'S THE LEAST WORST WAY TO PRESERVE META WITHOUT BREAKING EXISTING CONTRACTS
      return { data: body.data, status: response.status, meta: body.meta }
    }

    return { data: response.data as T, status: response.status }
  }
}
