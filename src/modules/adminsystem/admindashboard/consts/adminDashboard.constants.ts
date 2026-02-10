import type {
  AdminAuditRow,
  BackupSummary,
  HealthMetrics
} from '../entities/adminDashboard.entities'

export const STORAGE_KEY_ADMIN_USERS = 'adminsystem_users'
export const STORAGE_KEY_AUDIT_LOGS = 'adminsystem_audit_logs'
export const STORAGE_KEY_BACKUP_HISTORY = 'adminsystem_backup_history'

// Table Headers
export const AUDIT_HEADERS = [
  { title: 'Timestamp', key: 'timestamp' },
  { title: 'User', key: 'user' },
  { title: 'Action', key: 'action' },
  { title: 'Target', key: 'target' },
  { title: 'Details', key: 'details' }
] as const

// ---- mock fallback ----
export const MOCK_AUDIT_LOGS: AdminAuditRow[] = [
  {
    id: 'a1',
    timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    user: 'admin01',
    action: 'SETTING_CHANGE',
    target: 'System Settings',
    details: 'Changed uploadLimitMB to 15'
  },
  {
    id: 'a2',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    user: 'admin01',
    action: 'BACKUP',
    target: 'Backup',
    details: 'Manual backup executed'
  },
  {
    id: 'a3',
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    user: 'user05',
    action: 'LOGIN',
    target: 'Auth',
    details: 'Login success'
  }
]

export const MOCK_BACKUP_SUMMARY: BackupSummary = {
  lastBackupAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  lastBackupSizeMB: 128.5,
  lastBackupStatus: 'SUCCESS',
  nextScheduledAt: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString(),
  health: 'GOOD'
}

export const MOCK_HEALTH: HealthMetrics = {
  cpuPercent: 22,
  memoryPercent: 41,
  storagePercent: 58,
  activeSessions: 12
}

// ---- helpers ----
export function safeParseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

export function formatDateTime(iso?: string | null) {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  const hh = String(d.getHours()).padStart(2, '0')
  const mi = String(d.getMinutes()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd} ${hh}:${mi}`
}
