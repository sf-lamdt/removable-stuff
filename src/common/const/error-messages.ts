/**
 * UX-004: Error Messages
 * Centralized error messages in Japanese
 */

// Field validation errors
export const VALIDATION_ERRORS = {
  REQUIRED: (fieldName: string) => `${fieldName}は必須です`,
  MAX_LENGTH: (fieldName: string, max: number) => `${fieldName}は${max}文字以内で入力してください`,
  MIN_LENGTH: (fieldName: string, min: number) => `${fieldName}は${min}文字以上で入力してください`,
  INVALID_FORMAT: (fieldName: string) => `${fieldName}の形式が正しくありません`,
  INVALID_EMAIL: 'メールアドレスの形式が正しくありません',
  INVALID_PHONE: '電話番号の形式が正しくありません',
  INVALID_DATE: '日付の形式が正しくありません',
  INVALID_NUMBER: '数値を入力してください',
  MIN_VALUE: (fieldName: string, min: number) => `${fieldName}は${min}以上で入力してください`,
  MAX_VALUE: (fieldName: string, max: number) => `${fieldName}は${max}以下で入力してください`,
  PATTERN_MISMATCH: (fieldName: string) => `${fieldName}の形式が正しくありません`,
  DUPLICATE: (fieldName: string) => `この${fieldName}は既に使用されています`
} as const

// Network errors
export const NETWORK_ERRORS = {
  CONNECTION_ERROR: 'サーバーに接続できません。ネットワーク接続を確認してください',
  TIMEOUT: '接続がタイムアウトしました。再度お試しください',
  SERVER_ERROR: 'サーバーエラーが発生しました。しばらくしてから再度お試しください',
  NOT_FOUND: '要求されたリソースが見つかりません',
  BAD_REQUEST: 'リクエストが正しくありません'
} as const

// Authentication errors
export const AUTH_ERRORS = {
  SESSION_EXPIRED: 'セッションが切れました。再ログインしてください',
  UNAUTHORIZED: 'この操作を行う権限がありません',
  INVALID_CREDENTIALS: 'ユーザー名またはパスワードが正しくありません',
  ACCOUNT_LOCKED: 'アカウントがロックされています。管理者に連絡してください',
  TOKEN_EXPIRED: '認証トークンの有効期限が切れました。再ログインしてください'
} as const

// Business logic errors
export const BUSINESS_ERRORS = {
  CONFLICT: '他のユーザーによって更新されています。ページを再読み込みしてください',
  ALREADY_EXISTS: 'このデータは既に存在します',
  INVALID_STATE: '現在の状態では実行できません',
  DEPENDENCY_ERROR: '関連するデータが存在するため削除できません',
  QUOTA_EXCEEDED: '上限に達しました',
  OPERATION_FAILED: '操作に失敗しました'
} as const

// File upload errors
export const FILE_ERRORS = {
  FILE_TOO_LARGE: (maxSize: string) =>
    `ファイルサイズが大きすぎます。${maxSize}以下のファイルを選択してください`,
  INVALID_FILE_TYPE: (allowedTypes: string) =>
    `ファイル形式が正しくありません。${allowedTypes}のファイルを選択してください`,
  UPLOAD_FAILED: 'ファイルのアップロードに失敗しました',
  TOO_MANY_FILES: (max: number) =>
    `ファイル数が多すぎます。${max}個以下のファイルを選択してください`
} as const

// Success messages
export const SUCCESS_MESSAGES = {
  SAVED: '保存しました',
  CREATED: '作成しました',
  UPDATED: '更新しました',
  DELETED: '削除しました',
  SUBMITTED: '申請しました',
  APPROVED: '承認しました',
  REJECTED: '却下しました',
  UPLOADED: 'アップロードしました',
  EXPORTED: 'エクスポートしました',
  IMPORTED: 'インポートしました',
  SENT: '送信しました',
  COMPLETED: '完了しました'
} as const

// Field names (for error messages)
export const FIELD_NAMES = {
  PROJECT_CODE: '工事コード',
  PROJECT_NAME: '工事名称',
  CUSTOMER: '客先',
  START_DATE: '開始日',
  END_DATE: '終了日',
  MANAGER: '工事責任者',
  DEPARTMENT: '部署',
  EMAIL: 'メールアドレス',
  PASSWORD: 'パスワード',
  USER_NAME: 'ユーザー名',
  PHONE: '電話番号',
  ADDRESS: '住所',
  AMOUNT: '金額',
  QUANTITY: '数量',
  DESCRIPTION: '説明',
  COMMENT: 'コメント',
  FILE: 'ファイル'
} as const

/**
 * Get validation error message
 */
export const getValidationError = (
  type: keyof typeof VALIDATION_ERRORS,
  fieldName: string,
  value?: number
): string => {
  const errorFn = VALIDATION_ERRORS[type]
  if (typeof errorFn === 'function') {
    return errorFn(fieldName, value!)
  }
  return errorFn
}

/**
 * Get network error message
 */
export const getNetworkError = (type: keyof typeof NETWORK_ERRORS): string => {
  return NETWORK_ERRORS[type]
}

/**
 * Get auth error message
 */
export const getAuthError = (type: keyof typeof AUTH_ERRORS): string => {
  return AUTH_ERRORS[type]
}

/**
 * Get business error message
 */
export const getBusinessError = (type: keyof typeof BUSINESS_ERRORS): string => {
  return BUSINESS_ERRORS[type]
}

/**
 * Get file error message
 */
export const getFileError = (type: keyof typeof FILE_ERRORS, value?: string | number): string => {
  const errorFn = FILE_ERRORS[type]
  if (typeof errorFn === 'function') {
    // Type assertion based on the specific error type
    if (type === 'FILE_TOO_LARGE' || type === 'INVALID_FILE_TYPE') {
      return (errorFn as (val: string) => string)(value as string)
    } else if (type === 'TOO_MANY_FILES') {
      return (errorFn as (val: number) => string)(value as number)
    }
  }
  return errorFn as string
}

/**
 * Get success message
 */
export const getSuccessMessage = (type: keyof typeof SUCCESS_MESSAGES): string => {
  return SUCCESS_MESSAGES[type]
}
