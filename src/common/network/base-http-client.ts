import axiosInstance from '@/config/api'
import type { AxiosError, AxiosResponse } from 'axios'
import { HttpMethod } from './types'
import type { HttpRequest, HttpResponse, HttpError } from './types'

type ApiEnvelope<T> = {
  success: boolean
  data: T
  error?: string
}

export class BaseHttpClient {
  async request<TResponse>(request: HttpRequest): Promise<HttpResponse<TResponse>> {
    try {
      const isGet = request.method === HttpMethod.GET

      const axiosResponse: AxiosResponse = await axiosInstance.request({
        url: request.path,
        method: request.method,
        params: isGet ? request.params : undefined,
        data: !isGet ? request.data : undefined
      })

      const { data, status } = this.unwrapEnvelope<TResponse>(axiosResponse)
      const responseForTransform = { ...axiosResponse, data, status } as AxiosResponse<TResponse>

      return this.transform(responseForTransform)
    } catch (error) {
      const normalizedError = this.normalizeError(error)
      return Promise.reject(normalizedError)
    }
  }

  // Hook to reshape axios responses into the app's HttpResponse shape.
  protected transform<TResponse>(response: AxiosResponse<TResponse>): HttpResponse<TResponse> {
    return {
      data: response.data,
      status: response.status
    }
  }

  private unwrapEnvelope<T>(response: AxiosResponse): { data: T; status: number } {
    const body = response.data as ApiEnvelope<T>

    if (body && typeof body === 'object' && 'success' in body) {
      if (!body.success) {
        throw this.normalizeError({
          response,
          message: body.error ?? 'Request failed'
        } as AxiosError)
      }

      return { data: body.data, status: response.status }
    }

    return { data: response.data as T, status: response.status }
  }

  private normalizeError(error: unknown): HttpError {
    const axiosError = error as AxiosError

    return {
      message: (axiosError?.response?.data as any)?.error ?? axiosError?.message ?? 'Unknown error',
      status: axiosError?.response?.status,
      raw: error
    }
  }
}
