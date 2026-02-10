import type { AuditActionType } from '../entities/entities'

export const ACTION_TYPE_OPTIONS: Array<{ title: string; value: AuditActionType | 'ALL' }> = [
  { title: 'すべて', value: 'ALL' },
  { title: 'ログイン', value: 'LOGIN' },
  { title: 'ログアウト', value: 'LOGOUT' },
  { title: '作成', value: 'CREATE' },
  { title: '更新', value: 'UPDATE' },
  { title: '削除', value: 'DELETE' },
  { title: 'エクスポート', value: 'EXPORT' },
  { title: 'インポート', value: 'IMPORT' },
  { title: '承認', value: 'APPROVE' },
  { title: '却下', value: 'REJECT' },
  { title: 'バックアップ', value: 'BACKUP' },
  { title: '復元', value: 'RESTORE' }
]

export const AUDIT_LOG_HEADERS = [
  { title: '', key: 'data-table-expand', sortable: false, width: 36 },
  { title: '日時', key: 'timestamp', sortable: true },
  { title: 'ユーザー', key: 'user', sortable: true },
  { title: '操作', key: 'action', sortable: true },
  { title: '対象', key: 'target', sortable: true },
  { title: '詳細', key: 'details', sortable: false }
] as const
