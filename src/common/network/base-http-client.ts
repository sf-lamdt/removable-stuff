import axiosInstance from '@/config/api'
import type { AxiosError, AxiosResponse } from 'axios'
import { HttpMethod } from './types'
import type { HttpRequest, HttpResponse, HttpError } from './types'

// --- Types ---

export type ApiEnvelope<T> = {
  success: boolean
  data: T
  error?: string
}

// --- Utilities ---

/**
 * Type guard to check whether an error has been processed by HttpClient
 */
export function isHttpError(error: unknown): error is HttpError {
  return (
    typeof error === 'object' &&
    error !== null &&
    (error as any).__isHttpError === true
  )
}

// --- Base Class ---

export class BaseHttpClient {
  async request<TResponse>(request: HttpRequest): Promise<HttpResponse<TResponse>> {
    try {
      const isGet = request.method === HttpMethod.GET

      const axiosResponse: AxiosResponse = await axiosInstance.request({
        url: request.path,
        method: request.method,
        params: isGet ? request.params : undefined,
        data: !isGet ? request.data : undefined,
        headers: request.headers
      })

      // Unwrap envelope — throws HttpError if success: false
      const unwrappedData = this.unwrapEnvelope<TResponse>(axiosResponse)

      return this.transform({
        ...axiosResponse,
        data: unwrappedData
      })
    } catch (error) {
      // Funnel all errors through a single normalization point
      return Promise.reject(this.normalizeError(error))
    }
  }

  /**
   * Hook for subclasses to customize the response shape if needed
   */
  protected transform<TResponse>(response: AxiosResponse<TResponse>): HttpResponse<TResponse> {
    return {
      data: response.data,
      status: response.status
    }
  }

  /**
   * Unwraps the API envelope and validates business logic success flag.
   * Returns raw data if the response is not an envelope.
   */
  private unwrapEnvelope<T>(response: AxiosResponse): T {
    const body = response.data as ApiEnvelope<T>

    if (body && typeof body === 'object' && 'success' in body) {
      if (!body.success) {
        throw {
          message: body.error ?? 'Business Logic Failed',
          status: response.status,
          raw: body,
          __isHttpError: true
        } satisfies HttpError
      }
      return body.data
    }

    // API returned data directly without an envelope wrapper
    return response.data as T
  }

  /**
   * Normalizes any thrown value into a consistent HttpError shape
   */
  private normalizeError(error: unknown): HttpError {
    // Already a normalized HttpError — return as-is
    if (isHttpError(error)) return error

    // Axios error (network failure, 4xx, 5xx)
    if (error && typeof error === 'object' && 'isAxiosError' in error) {
      const axiosError = error as AxiosError
      return {
        message: (axiosError.response?.data as any)?.error ?? axiosError.message,
        status: axiosError.response?.status,
        raw: error,
        __isHttpError: true
      }
    }

    // Runtime or unknown error
    return {
      message: error instanceof Error ? error.message : 'Unknown error',
      status: undefined,
      raw: error,
      __isHttpError: true
    }
  }
}
