/**
 * MODAL DIALOG CONSTANTS (P-08-02)
 *
 * Constants for modal dialog components and toast notifications.
 */

// ==================== Dialog Sizes ====================

export const DIALOG_SIZES = {
  small: 400,
  medium: 500,
  large: 700
} as const

// ==================== Toast Durations (ms) ====================

export const TOAST_DURATIONS = {
  success: 3000,
  warning: 0, // Manual dismiss per DL-08-04
  error: 0, // manual dismiss
  info: 3000
} as const

// ==================== Delete Request Validation ====================

export const DELETE_REQUEST_LIMITS = {
  reasonMinLength: 1,
  reasonMaxLength: 500
} as const

// ==================== Error Messages (FE fixed i18n) ====================

export const DIALOG_ERROR_MESSAGES = {
  DELETE_REASON_REQUIRED: '削除理由を入力してください。',
  DELETE_REASON_MAX_LENGTH: '500文字以内で入力してください。',
  UNSAVED_CHANGES_MESSAGE:
    '入力内容が保存されていません。\n保存せずに戻りますか？',
  OVERLAY_DISABLED_DESTRUCTIVE:
    'Overlay click disabled for destructive dialogs.'
} as const

// ==================== Default Button Labels ====================

export const DIALOG_DEFAULT_LABELS = {
  cancel: 'キャンセル',
  ok: 'OK',
  confirm: '確認',
  submit: '申請',
  save: '保存',
  delete: '削除',
  upload: 'アップロード',
  close: '閉じる'
} as const

// ==================== Dialog Title Defaults ====================

export const DIALOG_TITLES = {
  confirmation: '確認',
  deleteRequest: '工事削除申請',
  deleteConfirm: '削除確認',
  overview: '工事概要',
  completion: '完了登録',
  upload: 'マスタデータアップロード'
} as const
