/**
 * Global Error Handler Composable
 *
 * Provides standardized error handling for controllers.
 * Normalizes any unknown throw into AppError, displays user-facing
 * notifications via useToast, and logs to console in dev mode.
 *
 * Three main utilities:
 *   handleError(error)     — normalize + show toast + log
 *   handleAsync(fn)        — wrap async fn with automatic error handling
 *   withLoading(ref, fn)   — handleAsync + loading state management
 */

import { ref, type Ref } from 'vue'
import {
  type AppError,
  type ErrorSeverityType,
  ErrorSeverity,
  ErrorCode,
  toAppError,
  isAuthError
} from '@/common/errors/error.types'
import { useToast } from './useToast'
import { NETWORK_ERRORS } from '@/common/const/error-messages'

// ─── Types ──────────────────────────────────────────────

interface HandleErrorOptions {
  /** Override the message shown to user (default: error.message) */
  userMessage?: string
  /** Suppress toast notification */
  silent?: boolean
  /** Callback after error is handled */
  onError?: (error: AppError) => void
}

interface HandleAsyncResult<T> {
  data: T | null
  error: AppError | null
}

// ─── Dev-mode logging ───────────────────────────────────

const isDev = import.meta.env.DEV

function logError(appError: AppError): void {
  if (!isDev) return

  console.error(
    `[${appError.name}] ${appError.code}`,
    {
      message: appError.message,
      statusCode: appError.statusCode,
      requestId: appError.requestId,
      severity: appError.severity
    },
    appError.cause ?? ''
  )
}

// ─── External error reporter hook ───────────────────────

type ErrorReporter = (error: AppError) => void
let externalReporter: ErrorReporter | null = null //TODO: Use when we have a logging service integrated (e.g. Sentry, LogRocket)

export function setErrorReporter(reporter: ErrorReporter): void {
  externalReporter = reporter
}

// ─── Composable ─────────────────────────────────────────

export function useErrorHandler() {
  const toast = useToast()

  /**
   * Normalize any error into AppError, show notification, log in dev.
   */
  function handleError(error: unknown, options: HandleErrorOptions = {}): AppError {
    const appError: AppError = toAppError(error)

    // Cancelled requests — silently ignore, no toast, no log
    if (appError.code === ErrorCode.CANCELLED) {
      return appError
    }

    logError(appError)

    externalReporter?.(appError)

    // Auth errors are handled by interceptor (redirect to login)
    if (isAuthError(appError)) {
      options.onError?.(appError)
      return appError
    }

    if (!options.silent) {
      const message = options.userMessage ?? appError.message ?? NETWORK_ERRORS.SERVER_ERROR
      showErrorToast(appError.severity, message)
    }

    options.onError?.(appError)
    return appError
  }

  /**
   * Wrap an async function with automatic error handling.
   * Returns { data, error } — never throws.
   */
  async function handleAsync<T>(
    fn: () => Promise<T>,
    options: HandleErrorOptions = {}
  ): Promise<HandleAsyncResult<T>> {
    try {
      const data = await fn()
      return { data, error: null }
    } catch (error) {
      const appError = handleError(error, options)
      return { data: null, error: appError }
    }
  }

  /**
   * handleAsync + loading state management.
   * Automatically sets loading ref to true/false around the operation.
   */
  async function withLoading<T>(
    loading: Ref<boolean>,
    fn: () => Promise<T>,
    options: HandleErrorOptions = {}
  ): Promise<HandleAsyncResult<T>> {
    loading.value = true
    try {
      return await handleAsync(fn, options)
    } finally {
      loading.value = false
    }
  }

  /**
   * Create a self-contained async handler with its own loading + error state.
   */
  function createAsyncAction<TArgs extends unknown[], TResult>(
    fn: (...args: TArgs) => Promise<TResult>,
    options: HandleErrorOptions = {}
  ) {
    const isLoading = ref(false)
    const error = ref<AppError | null>(null)

    const execute = async (...args: TArgs): Promise<TResult | null> => {
      isLoading.value = true
      error.value = null

      try {
        const result = await fn(...args)
        return result
      } catch (err) {
        const appError = handleError(err, options)
        error.value = appError
        return null
      } finally {
        isLoading.value = false
      }
    }

    return { execute, isLoading, error }
  }

  // ─── Toast severity mapping ─────────────────────────

  function showErrorToast(severity: ErrorSeverityType, message: string): void {
    switch (severity) {
      case ErrorSeverity.LOW:
        toast.warning(message)
        break
      case ErrorSeverity.MEDIUM:
      case ErrorSeverity.HIGH:
      case ErrorSeverity.CRITICAL:
        toast.error(message)
        break
    }
  }

  return {
    handleError,
    handleAsync,
    withLoading,
    createAsyncAction
  }
}
