export type SmtpStatus = 'CONNECTED' | 'DISCONNECTED' | 'UNKNOWN'
export type BackupStatus = 'SUCCESS' | 'FAILED' | 'RUNNING'

export type AuditActionType =
  | 'LOGIN'
  | 'LOGOUT'
  | 'CREATE'
  | 'UPDATE'
  | 'DELETE'
  | 'IMPORT'
  | 'EXPORT'
  | 'BACKUP'
  | 'RESTORE'
  | 'SETTING_CHANGE'

export interface AdminAuditRow {
  id: string
  timestamp: string // ISO
  user: string
  action: AuditActionType
  target: string
  details: string
}

export interface BackupSummary {
  lastBackupAt: string | null
  lastBackupSizeMB: number | null
  lastBackupStatus: BackupStatus
  nextScheduledAt: string | null
  health: 'GOOD' | 'WARN' | 'BAD'
}

export interface HealthMetrics {
  cpuPercent: number
  memoryPercent: number
  storagePercent: number
  activeSessions: number
}

export interface AdminUserLike {
  status?: string
  lastLoginAt?: string | null
}
