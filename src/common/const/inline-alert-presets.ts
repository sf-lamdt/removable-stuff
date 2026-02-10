/**
 * UX-004: Inline Alert Presets
 * Predefined inline alert messages for common scenarios
 */

export interface InlineAlertPreset {
  type: 'info' | 'warning' | 'error' | 'success'
  message: string
  items?: string[]
  closable?: boolean
}

/**
 * Info alerts
 */
export const INLINE_ALERT_INFO = {
  PENDING_APPROVAL: {
    type: 'info' as const,
    message: 'この工事は承認待ち状態です。編集するには申請を取り下げてください。',
    closable: false
  },
  APPROVED_PROJECT: {
    type: 'info' as const,
    message: 'この工事は承認済みです。',
    closable: false
  },
  DRAFT_MODE: {
    type: 'info' as const,
    message: 'この工事は下書き保存されています。申請するには必須項目をすべて入力してください。',
    closable: false
  },
  READ_ONLY: {
    type: 'info' as const,
    message: 'この工事は閲覧のみ可能です。編集権限がありません。',
    closable: false
  },
  VERSION_INFO: (version: number) => ({
    type: 'info' as const,
    message: `バージョン ${version} を表示しています。`,
    closable: false
  })
} as const

/**
 * Warning alerts
 */
export const INLINE_ALERT_WARNING = {
  EDIT_APPROVED: {
    type: 'warning' as const,
    message: '承認済み工事を編集すると新しいバージョンが作成されます。',
    closable: false
  },
  UNSAVED_CHANGES: {
    type: 'warning' as const,
    message: '未保存の変更があります。ページを離れると変更が失われます。',
    closable: true
  },
  INCOMPLETE_DATA: {
    type: 'warning' as const,
    message: 'データが不完全です。すべての必須項目を入力してください。',
    closable: true
  },
  DUPLICATE_WARNING: {
    type: 'warning' as const,
    message: '同じ工事コードが既に存在します。確認してください。',
    closable: true
  },
  EXPIRING_SOON: (days: number) => ({
    type: 'warning' as const,
    message: `工事期間の終了まで ${days} 日です。`,
    closable: true
  })
} as const

/**
 * Error alerts
 */
export const INLINE_ALERT_ERROR = {
  VALIDATION_ERRORS: (errors: string[]) => ({
    type: 'error' as const,
    message: '入力内容に問題があります:',
    items: errors,
    closable: false
  }),
  SAVE_FAILED: {
    type: 'error' as const,
    message: '保存に失敗しました。再度お試しください。',
    closable: true
  },
  LOAD_FAILED: {
    type: 'error' as const,
    message: 'データの読み込みに失敗しました。ページを再読み込みしてください。',
    closable: true
  },
  PERMISSION_DENIED: {
    type: 'error' as const,
    message: 'この操作を行う権限がありません。',
    closable: false
  },
  NETWORK_ERROR: {
    type: 'error' as const,
    message: 'サーバーに接続できません。ネットワーク接続を確認してください。',
    closable: true
  }
} as const

/**
 * Success alerts
 */
export const INLINE_ALERT_SUCCESS = {
  SAVED: {
    type: 'success' as const,
    message: '保存しました。',
    closable: true
  },
  SUBMITTED: {
    type: 'success' as const,
    message: '申請しました。承認者に通知を送信しました。',
    closable: true
  },
  APPROVED: {
    type: 'success' as const,
    message: '承認しました。',
    closable: true
  },
  COMPLETED: {
    type: 'success' as const,
    message: '処理が完了しました。',
    closable: true
  }
} as const

/**
 * Get inline alert preset
 */
export const getInlineAlertPreset = (
  category: 'info' | 'warning' | 'error' | 'success',
  key: string
): InlineAlertPreset | null => {
  switch (category) {
    case 'info':
      return (INLINE_ALERT_INFO as any)[key] || null
    case 'warning':
      return (INLINE_ALERT_WARNING as any)[key] || null
    case 'error':
      return (INLINE_ALERT_ERROR as any)[key] || null
    case 'success':
      return (INLINE_ALERT_SUCCESS as any)[key] || null
    default:
      return null
  }
}
