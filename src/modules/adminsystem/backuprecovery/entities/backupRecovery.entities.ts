export type BackupStatus = 'SUCCESS' | 'FAILED' | 'RUNNING'

export type BackupHistoryRow = {
  id: string
  createdAt: string // 'YYYY/MM/DD HH:mm'
  sizeMB: number
  status: BackupStatus
  note?: string
}

export type LastBackupInfo = {
  date: string
  sizeMB: number
  status: BackupStatus
}

export type NextBackupInfo = {
  date: string
  ruleText: string // e.g. 毎日 02:00
}
