import type { BackupHistoryRow } from '../entities/backupRecovery.entities.ts'

export const backupHistoryHeaders = [
  { title: 'バックアップ日時', key: 'createdAt' },
  { title: 'サイズ(MB)', key: 'sizeMB' },
  { title: 'ステータス', key: 'status' },
  { title: '備考', key: 'note' },
  { title: '操作', key: 'actions', sortable: false }
]

export const mockBackupHistory: BackupHistoryRow[] = [
  {
    id: 'BKP-20251224-0200',
    createdAt: '2025/12/24 02:00',
    sizeMB: 128.4,
    status: 'SUCCESS',
    note: '定期バックアップ'
  },
  {
    id: 'BKP-20251223-0200',
    createdAt: '2025/12/23 02:00',
    sizeMB: 125.1,
    status: 'SUCCESS',
    note: '定期バックアップ'
  },
  {
    id: 'BKP-20251222-1200',
    createdAt: '2025/12/22 12:00',
    sizeMB: 124.7,
    status: 'FAILED',
    note: 'ストレージ不足'
  }
]
