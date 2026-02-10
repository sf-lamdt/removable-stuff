export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface ToastMessage {
  message: string
  description?: string
  type: ToastType
  /**
   * Duration in milliseconds.
   * 0 or undefined means manual dismiss.
   */
  duration?: number
}
