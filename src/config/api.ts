import { STORAGE_KEYS } from '@/common/const/constants'
import { NETWORK_ERRORS, AUTH_ERRORS } from '@/common/const/error-messages'
import {
  ApiError,
  AuthError,
  ForbiddenError,
  NotFoundError,
  ValidationError,
  ServerError,
  NetworkError,
  CancelledError,
  ErrorCode,
} from '@/common/errors/error.types'
import type { AppError } from '@/common/errors/error.types'
import router from '@/router'
import axios, { type AxiosRequestHeaders, type AxiosError, type InternalAxiosRequestConfig } from 'axios'

const AXIOS_TIMEOUT_REQUEST = 10000
const MAX_RETRY_COUNT = 1
const RETRYABLE_STATUS_CODES = [503]

// ─── Retry config attached to request ───────────────────

interface RetryableConfig extends InternalAxiosRequestConfig {
  __retryCount?: number
  __requestId?: string
}

// ─── Generate request ID for traceability ───────────────

let requestCounter = 0
function generateRequestId(): string {
  return `req_${Date.now()}_${++requestCounter}`
}

// ─── Axios instance ─────────────────────────────────────

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_API_URL,
  timeout: AXIOS_TIMEOUT_REQUEST,
  headers: {
    Accept: 'application/json'
  }
})

// ─── Auth token management ──────────────────────────────

const applyAuthToken = (token: string | null) => {
  if (!token) {
    delete axiosInstance.defaults.headers.common.Authorization
    return
  }

  axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`
}

const loadTokenFromStorage = () => {
  const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
  applyAuthToken(token)
}

// ─── Request interceptor ────────────────────────────────

axiosInstance.interceptors.request.use((config: RetryableConfig) => {
  const headers: AxiosRequestHeaders = (config.headers ?? {}) as AxiosRequestHeaders

  const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  config.__requestId = config.__requestId ?? generateRequestId()
  config.headers = headers
  return config
})

// ─── Response interceptor: map HTTP errors to AppError ──

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    // Cancelled requests — silently reject, no toast, no redirect
    if (axios.isCancel(error)) {
      return Promise.reject(new CancelledError({ cause: error }))
    }

    const config = error.config as RetryableConfig | undefined
    const status = error.response?.status
    const requestId = config?.__requestId

    // Retry logic for 503 / timeout
    if (config && shouldRetry(error, config)) {
      config.__retryCount = (config.__retryCount ?? 0) + 1
      return axiosInstance.request(config)
    }

    // Map to typed AppError
    const appError = mapAxiosErrorToAppError(error, status, requestId)

    // 401: clear token and redirect
    if (appError instanceof AuthError) {
      clearApiAuthToken()
      router.push('/login')
    }

    return Promise.reject(appError)
  }
)

// ─── Helpers ────────────────────────────────────────────

function shouldRetry(error: AxiosError, config: RetryableConfig): boolean {
  const retryCount = config.__retryCount ?? 0
  if (retryCount >= MAX_RETRY_COUNT) return false

  const status = error.response?.status
  if (status && RETRYABLE_STATUS_CODES.includes(status)) return true
  if (error.code === 'ECONNABORTED') return true

  return false
}

function mapAxiosErrorToAppError(
  error: AxiosError,
  status: number | undefined,
  requestId: string | undefined
): AppError {
  const responseData = error.response?.data as Record<string, unknown> | undefined
  const serverMessage = typeof responseData?.error === 'string' ? responseData.error : undefined

  // Network-level failures (no response received)
  if (!error.response) {
    if (error.code === 'ECONNABORTED') {
      return new NetworkError({
        message: NETWORK_ERRORS.TIMEOUT,
        code: ErrorCode.TIMEOUT,
        cause: error,
      })
    }
    return new NetworkError({
      message: NETWORK_ERRORS.CONNECTION_ERROR,
      cause: error,
    })
  }

  // HTTP status-based mapping
  switch (status) {
    case 400:
      return new ValidationError({
        message: serverMessage ?? NETWORK_ERRORS.BAD_REQUEST,
        fields: responseData?.fields as Record<string, string> | undefined,
        requestId,
        cause: error,
      })

    case 401:
      return new AuthError({
        message: serverMessage ?? AUTH_ERRORS.SESSION_EXPIRED,
        requestId,
        cause: error,
      })

    case 403:
      return new ForbiddenError({
        message: serverMessage ?? AUTH_ERRORS.UNAUTHORIZED,
        requestId,
        cause: error,
      })

    case 404:
      return new NotFoundError({
        message: serverMessage ?? NETWORK_ERRORS.NOT_FOUND,
        metadata: { url: error.config?.url },
        requestId,
        cause: error,
      })

    case 409:
      return new ApiError({
        message: serverMessage ?? 'リソースが競合しています',
        statusCode: 409,
        code: ErrorCode.CONFLICT,
        requestId,
        cause: error,
      })

    case 500:
    case 502:
    case 503:
      return new ServerError({
        message: serverMessage ?? NETWORK_ERRORS.SERVER_ERROR,
        statusCode: status,
        requestId,
        cause: error,
      })

    default:
      return new ApiError({
        message: serverMessage ?? NETWORK_ERRORS.SERVER_ERROR,
        statusCode: status ?? 0,
        requestId,
        cause: error,
      })
  }
}

// ─── Initialize ─────────────────────────────────────────

loadTokenFromStorage()

export const apiClient = axiosInstance
export const setApiAuthToken = applyAuthToken
export const clearApiAuthToken = () => applyAuthToken(null)

export default axiosInstance
