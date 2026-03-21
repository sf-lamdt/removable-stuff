/**
 * MODAL DIALOG ENTITIES (P-08-02)
 *
 * Domain types for the shared modal dialog pattern.
 * Used by DL-03-01, DL-03-03, DL-03-05, DL-03-06, DL-06-03, DL-07-01, DL-08-01, DL-08-02, DL-08-04.
 */

// ==================== Dialog Variants ====================

/** Primary button style variant */
export type DialogVariant = 'default' | 'destructive' | 'warning'

/** Dialog size */
export type DialogSize = 'small' | 'medium' | 'large'

// ==================== Base Modal Props ====================

export interface BaseModalProps {
  /** Dialog title (JP) */
  title: string
  /** Primary action button label (JP) */
  primaryLabel?: string
  /** Cancel button label, default: "キャンセル" */
  cancelLabel?: string
  /** Primary button style */
  variant?: DialogVariant
  /** Dialog width */
  size?: DialogSize
  /** Disable overlay click to close */
  persistent?: boolean
  /** Destructive dialog: overlay/escape disabled */
  destructive?: boolean
  /** Loading state: disables primary button */
  loading?: boolean
  /** Disable primary button */
  disabled?: boolean
  /** Focus first input on open (for forms) */
  focusFirstInput?: boolean
}

// ==================== Delete Request Dialog (DL-08-02) ====================

export interface DeleteRequestForm {
  /** Required deletion reason (1-500 chars) */
  reason: string
}

/** Project context for delete request */
export interface DeleteRequestContext {
  projectCode: string
  projectName: string
  projectStatus: string
}

// ==================== Toast Notification (DL-08-04) ====================

export type ToastVariant = 'success' | 'error' | 'warning' | 'info'

export interface ToastConfig {
  /** Toast message text (JP) */
  message: string
  /** Optional description/details */
  description?: string
  /** Toast type determines icon, color, position, auto-close */
  variant?: ToastVariant
  /** Duration in ms. 0 = manual dismiss. Defaults per variant. */
  duration?: number
}

// ==================== Unsaved Changes Dialog (DL-08-01 Variant B) ====================

export type UnsavedChangesAction = 'cancel' | 'save-draft' | 'discard'

// ==================== Action Confirmation (DL-08-01 Variant A) ====================

export interface ActionConfirmConfig {
  /** Action name for message "{actionName}を実行しますか？" */
  actionName?: string
  /** Custom message override */
  message?: string
  /** OK button text */
  okText?: string
  /** Cancel button text */
  cancelText?: string
  /** Primary button color */
  okColor?: string
  /** Treat as destructive (red button) */
  dangerous?: boolean
}
