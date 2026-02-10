export type EmptyStateSize = 'small' | 'medium' | 'large'

export interface EmptyStatePreset {
  icon?: string
  iconColor?: string
  title?: string
  message: string
  description?: string
  actionText?: string
  actionIcon?: string
  actionColor?: string
  size?: EmptyStateSize
}

export const EMPTY_STATE_PRESETS: Record<string, EmptyStatePreset> = {
  NO_PROJECTS: {
    icon: 'mdi-folder-open-outline',
    message: 'プロジェクトがありません',
    description: '新しいプロジェクトを作成してください',
    actionText: '新規作成',
    actionIcon: 'mdi-plus'
  },
  NO_RESULTS: {
    icon: 'mdi-magnify',
    message: '検索結果がありません',
    description: '検索条件を変更して再度お試しください'
  },
  ERROR: {
    icon: 'mdi-alert-circle-outline',
    iconColor: 'error',
    message: 'データの読み込みに失敗しました',
    description: 'ページを再読み込みしてください',
    actionText: '再読み込み',
    actionIcon: 'mdi-refresh',
    actionColor: 'error'
  }
}

export const getEmptyStatePreset = (key: string): EmptyStatePreset => {
  return EMPTY_STATE_PRESETS[key] ?? { message: '' }
}
