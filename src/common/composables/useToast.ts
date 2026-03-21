/**
 * UX-004: Toast Notification Composable
 * Centralized toast notification management
 */

import { ref } from 'vue'
import type { ToastMessage } from '../const/toast-messages'

export interface Toast extends ToastMessage {
  id: string
  visible: boolean
}

const toasts = ref<Toast[]>([])
let toastIdCounter = 0

const MAX_VISIBLE_TOASTS = 3

export const useToast = () => {
  /**
   * Show a toast notification
   */
  const showToast = (config: ToastMessage | string): string => {
    const toastConfig: ToastMessage =
      typeof config === 'string' ? { message: config, type: 'info', duration: 3000 } : config

    const id = `toast-${++toastIdCounter}`
    const toast: Toast = {
      id,
      visible: true,
      ...toastConfig
    }

    toasts.value.push(toast)

    // Enforce max visible toasts — dismiss oldest until under cap
    // DL-08-04 ACT-03.02: keep max 3 visible, oldest auto-dismissed
    while (toasts.value.length > MAX_VISIBLE_TOASTS) {
      const oldest = toasts.value[0]
      if (oldest) hideToast(oldest.id)
    }

    // Auto-dismiss if duration is set
    if (toast.duration && toast.duration > 0) {
      setTimeout(() => {
        hideToast(id)
      }, toast.duration)
    }

    return id
  }

  /**
   * Hide a specific toast
   */
  const hideToast = (id: string) => {
    const index = toasts.value.findIndex((t) => t.id === id)
    if (index !== -1) {
      toasts.value[index]!.visible = false
      // Remove after animation
      setTimeout(() => {
        toasts.value = toasts.value.filter((t) => t.id !== id)
      }, 300)
    }
  }

  /**
   * Clear all toasts
   */
  const clearAllToasts = () => {
    toasts.value.forEach((toast) => {
      toast.visible = false
    })
    setTimeout(() => {
      toasts.value = []
    }, 300)
  }

  /**
   * Convenience methods
   */
  const success = (message: string, description?: string) => {
    return showToast({
      message,
      description,
      type: 'success',
      duration: 3000
    })
  }

  const error = (message: string, description?: string) => {
    return showToast({
      message,
      description,
      type: 'error',
      duration: 0 // Manual dismiss for errors
    })
  }

  const warning = (message: string, description?: string) => {
    return showToast({
      message,
      description,
      type: 'warning',
      duration: 0 // Manual dismiss — warning requires user acknowledgment per DL-08-04
    })
  }

  const info = (message: string, description?: string) => {
    return showToast({
      message,
      description,
      type: 'info',
      duration: 3000
    })
  }

  return {
    toasts,
    showToast,
    hideToast,
    clearAllToasts,
    success,
    error,
    warning,
    info
  }
}
