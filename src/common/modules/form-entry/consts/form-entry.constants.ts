/**
 * FORM ENTRY CONSTANTS (P-08-01)
 *
 * Common constants for form field components.
 */

// Autocomplete defaults
export const AUTOCOMPLETE_DEBOUNCE_MS = 300
export const AUTOCOMPLETE_MIN_CHARS = 2
export const AUTOCOMPLETE_MAX_SUGGESTIONS = 10

// Validation error messages (FE fixed i18n per SDD)
export const FORM_VALIDATION_MESSAGES = {
  REQUIRED: '必須項目です。',
  MAX_LENGTH: (max: number) => `入力文字数が上限を超えています。(${max}文字以内)`,
  INVALID_FORMAT: '入力形式が正しくありません。',
  DATE_FORMAT: '入力形式が正しくありません。',
  NUMBER_REQUIRED: '数値を入力してください。',
  SERVER_ERROR: 'サーバーエラーが発生しました。',
  NO_RESULTS: '該当なし'
} as const

// ID patterns per SDD §2.2
export const FIELD_ID_SUFFIX = {
  LABEL: '_label',
  ERROR: '_error',
  HINT: '_hint'
} as const
