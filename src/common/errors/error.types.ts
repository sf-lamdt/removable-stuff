/**
 * Centralized Error Type System
 *
 * All application errors extend AppError base class.
 * Layers: Axios interceptor creates typed errors -> Controller catches -> View displays.
 *
 * Error hierarchy:
 *   AppError (base)
 *   ├── ApiError        — HTTP 4xx/5xx from backend
 *   │   ├── AuthError         — 401
 *   │   ├── ForbiddenError    — 403
 *   │   ├── NotFoundError     — 404
 *   │   ├── ValidationError   — 400 (backend validation)
 *   │   └── ServerError       — 500/502/503
 *   ├── NetworkError    — timeout, offline, DNS failure
 *   └── RuntimeError    — unexpected JS errors
 */

// ─── Error Codes ────────────────────────────────────────

export const ErrorCode = {
  // API errors
  VALIDATION: 'VALIDATION_ERROR',
  AUTH: 'AUTH_ERROR',
  FORBIDDEN: 'FORBIDDEN_ERROR',
  NOT_FOUND: 'NOT_FOUND_ERROR',
  SERVER: 'SERVER_ERROR',
  CONFLICT: 'CONFLICT_ERROR',

  // Network errors
  NETWORK: 'NETWORK_ERROR',
  TIMEOUT: 'TIMEOUT_ERROR',
  OFFLINE: 'OFFLINE_ERROR',

  // Cancellation
  CANCELLED: 'CANCELLED_ERROR',

  // Runtime errors
  RUNTIME: 'RUNTIME_ERROR',
  UNKNOWN: 'UNKNOWN_ERROR'
} as const

export type ErrorCodeType = (typeof ErrorCode)[keyof typeof ErrorCode]

// ─── Severity ───────────────────────────────────────────

export const ErrorSeverity = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
} as const

export type ErrorSeverityType = (typeof ErrorSeverity)[keyof typeof ErrorSeverity]

// ─── Base AppError ──────────────────────────────────────

export class AppError extends Error {
  readonly code: ErrorCodeType
  readonly severity: ErrorSeverityType
  readonly statusCode?: number
  readonly metadata: Record<string, unknown>
  readonly requestId?: string
  readonly timestamp: number
  cause?: unknown

  constructor(params: {
    message: string
    code: ErrorCodeType
    severity?: ErrorSeverityType
    statusCode?: number
    metadata?: Record<string, unknown>
    requestId?: string
    cause?: unknown
  }) {
    super(params.message)
    this.name = 'AppError'
    this.code = params.code
    this.severity = params.severity ?? ErrorSeverity.MEDIUM
    this.statusCode = params.statusCode
    this.metadata = params.metadata ?? {}
    this.requestId = params.requestId
    this.timestamp = Date.now()

    if (params.cause) {
      this.cause = params.cause
    }
  }
}

// ─── API Errors ─────────────────────────────────────────

export class ApiError extends AppError {
  constructor(params: {
    message: string
    statusCode: number
    code?: ErrorCodeType
    severity?: ErrorSeverityType
    metadata?: Record<string, unknown>
    requestId?: string
    cause?: unknown
  }) {
    super({
      ...params,
      code: params.code ?? ErrorCode.SERVER
    })
    this.name = 'ApiError'
  }
}

export class AuthError extends AppError {
  readonly _type = 'AuthError' as const

  constructor(params: { message: string; requestId?: string; cause?: unknown }) {
    super({
      ...params,
      code: ErrorCode.AUTH,
      severity: ErrorSeverity.HIGH,
      statusCode: 401
    })
    this.name = 'AuthError'
  }
}

export class ForbiddenError extends AppError {
  constructor(params: { message: string; requestId?: string; cause?: unknown }) {
    super({
      ...params,
      code: ErrorCode.FORBIDDEN,
      severity: ErrorSeverity.MEDIUM,
      statusCode: 403
    })
    this.name = 'ForbiddenError'
  }
}

export class NotFoundError extends AppError {
  constructor(params: {
    message: string
    metadata?: Record<string, unknown>
    requestId?: string
    cause?: unknown
  }) {
    super({
      ...params,
      code: ErrorCode.NOT_FOUND,
      severity: ErrorSeverity.LOW,
      statusCode: 404
    })
    this.name = 'NotFoundError'
  }
}

export class ValidationError extends AppError {
  readonly fields?: Record<string, string>

  constructor(params: {
    message: string
    fields?: Record<string, string>
    metadata?: Record<string, unknown>
    requestId?: string
    cause?: unknown
  }) {
    super({
      ...params,
      code: ErrorCode.VALIDATION,
      severity: ErrorSeverity.LOW,
      statusCode: 400
    })
    this.name = 'ValidationError'
    this.fields = params.fields
  }
}

export class ServerError extends AppError {
  constructor(params: {
    message: string
    statusCode?: number
    requestId?: string
    cause?: unknown
  }) {
    super({
      ...params,
      code: ErrorCode.SERVER,
      severity: ErrorSeverity.HIGH,
      statusCode: params.statusCode ?? 500
    })
    this.name = 'ServerError'
  }
}

// ─── Network Errors ─────────────────────────────────────

export class NetworkError extends AppError {
  constructor(params: { message: string; code?: ErrorCodeType; cause?: unknown }) {
    super({
      ...params,
      code: params.code ?? ErrorCode.NETWORK,
      severity: ErrorSeverity.HIGH
    })
    this.name = 'NetworkError'
  }
}

// ─── Cancellation Error ─────────────────────────────────

export class CancelledError extends AppError {
  constructor(params?: { message?: string; cause?: unknown }) {
    super({
      message: params?.message ?? 'Request was cancelled',
      code: ErrorCode.CANCELLED,
      severity: ErrorSeverity.LOW,
      cause: params?.cause
    })
    this.name = 'CancelledError'
  }
}

// ─── Runtime Errors ─────────────────────────────────────

export class RuntimeError extends AppError {
  constructor(params: { message: string; cause?: unknown; metadata?: Record<string, unknown> }) {
    super({
      ...params,
      code: ErrorCode.RUNTIME,
      severity: ErrorSeverity.CRITICAL
    })
    this.name = 'RuntimeError'
  }
}

// ─── Type Guards ────────────────────────────────────────

export function isAppError(error: unknown): error is AppError {
  return error instanceof AppError
}

export function isAuthError(error: unknown): error is AuthError {
  return error instanceof AuthError
}

export function isValidationError(error: unknown): error is ValidationError {
  return error instanceof ValidationError
}

export function isCancelledError(error: unknown): error is CancelledError {
  return error instanceof CancelledError
}

export function isNetworkError(error: unknown): error is NetworkError {
  return error instanceof NetworkError
}

export function isServerError(error: unknown): error is ServerError {
  return error instanceof ServerError
}

// ─── Utility: Normalize any unknown throw into AppError ─

export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error

  if (error instanceof Error) {
    return new RuntimeError({
      message: error.message,
      cause: error
    })
  }

  return new RuntimeError({
    message: typeof error === 'string' ? error : 'An unexpected error occurred',
    cause: error
  })
}
