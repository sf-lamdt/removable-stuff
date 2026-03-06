/**
 * Global Error Boundary Plugin
 *
 * Catches ALL unhandled errors in the Vue app:
 *   - Vue component render/lifecycle errors (app.config.errorHandler)
 *   - Unhandled promise rejections (window.onunhandledrejection)
 *   - Uncaught runtime exceptions (window.onerror)
 *
 * Severity routing:
 *   - CRITICAL: redirect to error page
 *   - HIGH/MEDIUM: show toast notification
 *   - LOW: show warning toast
 *   - AuthError: redirect to login (safety net)
 */

import type { App, ComponentPublicInstance } from 'vue'
import {
  type AppError,
  ErrorSeverity,
  toAppError,
  isAuthError,
} from '@/common/errors/error.types'
import { setErrorReporter } from '@/common/composables/useErrorHandler'
import { useToast } from '@/common/composables/useToast'

// ─── Configuration ──────────────────────────────────────

interface ErrorBoundaryOptions {
  errorPageRoute?: string
  captureGlobalErrors?: boolean
  reporter?: (error: AppError, context?: ErrorContext) => void
}

interface ErrorContext {
  componentName?: string
  info?: string
  source?: string
}

// ─── Plugin ─────────────────────────────────────────────

export function createErrorBoundary(options: ErrorBoundaryOptions = {}) {
  const {
    errorPageRoute = '/error',
    captureGlobalErrors = true,
    reporter,
  } = options

  return {
    install(app: App) {
      const toast = useToast()

      if (reporter) {
        setErrorReporter((error) => reporter(error))
      }

      // ─── Vue error handler ──────────────────────────

      app.config.errorHandler = (
        err: unknown,
        instance: ComponentPublicInstance | null,
        info: string
      ) => {
        const appError = toAppError(err)
        const context: ErrorContext = {
          componentName: instance?.$options?.name ?? instance?.$options?.__name ?? undefined,
          info,
        }

        processError(appError, context)
      }

      // ─── Window-level error catchers ────────────────

      if (captureGlobalErrors && typeof window !== 'undefined') {
        window.addEventListener('unhandledrejection', (event: PromiseRejectionEvent) => {
          event.preventDefault()
          const appError = toAppError(event.reason)
          processError(appError, { info: 'unhandledrejection' })
        })

        window.addEventListener('error', (event: ErrorEvent) => {
          if (!event.error) return

          const appError = toAppError(event.error)
          processError(appError, {
            source: event.filename,
            info: `line ${event.lineno}:${event.colno}`,
          })
        })
      }

      // ─── Central error processor ────────────────────

      function processError(appError: AppError, context: ErrorContext): void {
        if (import.meta.env.DEV) {
          console.error(
            `[ErrorBoundary] ${appError.name} in ${context.componentName ?? 'unknown'}`,
            { error: appError, context }
          )
        }

        reporter?.(appError, context)

        if (isAuthError(appError)) {
          navigateSafe('/login')
          return
        }

        switch (appError.severity) {
          case ErrorSeverity.CRITICAL:
            navigateSafe(errorPageRoute)
            break
          case ErrorSeverity.HIGH:
          case ErrorSeverity.MEDIUM:
            toast.error(appError.message)
            break
          case ErrorSeverity.LOW:
            toast.warning(appError.message)
            break
        }
      }

      // ─── Safe navigation (avoid infinite loops) ─────

      function navigateSafe(path: string): void {
        try {
          const router = app.config.globalProperties.$router
          if (router && router.currentRoute?.value?.path !== path) {
            router.push(path)
          }
        } catch {
          window.location.href = path
        }
      }
    }
  }
}
