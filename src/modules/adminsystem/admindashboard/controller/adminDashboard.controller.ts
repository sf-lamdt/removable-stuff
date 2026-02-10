import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'

// Entities
import type {
  BackupSummary,
  HealthMetrics,
  AdminAuditRow,
  AdminUserLike
} from '../entities/adminDashboard.entities'

// Constants & Helpers
import {
  STORAGE_KEY_ADMIN_USERS,
  STORAGE_KEY_AUDIT_LOGS,
  STORAGE_KEY_BACKUP_HISTORY,
  MOCK_AUDIT_LOGS,
  MOCK_BACKUP_SUMMARY,
  MOCK_HEALTH,
  AUDIT_HEADERS,
  clamp,
  formatDateTime,
  safeParseJson
} from '../consts/adminDashboard.constants'

import {
  DEFAULT_SYSTEM_SETTINGS,
  STORAGE_KEY_SYSTEM_SETTINGS
} from '@/modules/adminsystem/systemsettings/consts/systemSettings.constants'

export const useAdminDashboardController = () => {
  const router = useRouter()

  // --- State ---
  const users = ref<AdminUserLike[]>([])
  const auditLogs = ref<AdminAuditRow[]>([])
  const backup = ref<BackupSummary>({ ...MOCK_BACKUP_SUMMARY }) // Init default safely
  const settings = ref<any>({ ...DEFAULT_SYSTEM_SETTINGS })
  const health = ref<HealthMetrics>({ ...MOCK_HEALTH })
  const expanded = ref<string[]>([]) // For Data Table expansion

  let healthTimer: number | null = null

  // --- Loaders ---
  const loadUsers = (): AdminUserLike[] => {
    return safeParseJson<AdminUserLike[]>(localStorage.getItem(STORAGE_KEY_ADMIN_USERS), [])
  }

  const loadAudit = (): AdminAuditRow[] => {
    const data = safeParseJson<AdminAuditRow[]>(
      localStorage.getItem(STORAGE_KEY_AUDIT_LOGS),
      MOCK_AUDIT_LOGS
    )
    return [...data].sort((a, b) => (a.timestamp < b.timestamp ? 1 : -1))
  }

  const loadBackup = (): BackupSummary => {
    return safeParseJson<BackupSummary>(
      localStorage.getItem(STORAGE_KEY_BACKUP_HISTORY),
      MOCK_BACKUP_SUMMARY
    )
  }

  const loadSettings = () => {
    const raw = localStorage.getItem(STORAGE_KEY_SYSTEM_SETTINGS)
    return raw
      ? { ...DEFAULT_SYSTEM_SETTINGS, ...safeParseJson(raw, {}) }
      : { ...DEFAULT_SYSTEM_SETTINGS }
  }

  const reloadAll = () => {
    users.value = loadUsers()
    auditLogs.value = loadAudit()
    backup.value = loadBackup()
    settings.value = loadSettings()
  }

  // --- Lifecycle ---
  onMounted(() => {
    reloadAll()

    // Start Health Simulation
    healthTimer = window.setInterval(() => {
      health.value = {
        cpuPercent: clamp(health.value.cpuPercent + (Math.random() * 10 - 5), 1, 99),
        memoryPercent: clamp(health.value.memoryPercent + (Math.random() * 6 - 3), 1, 99),
        storagePercent: clamp(health.value.storagePercent + (Math.random() * 2 - 1), 1, 99),
        activeSessions: Math.max(
          0,
          Math.round(health.value.activeSessions + (Math.random() * 4 - 2))
        )
      }
    }, 4000)
  })

  onBeforeUnmount(() => {
    if (healthTimer) window.clearInterval(healthTimer)
  })

  // --- Computed Props: Users ---
  const userTotal = computed(() => users.value.length)
  const userActive = computed(() => users.value.filter((u) => u.status === 'ACTIVE').length)
  const userRecent = computed(() => {
    const now = Date.now()
    const sevenDays = 1000 * 60 * 60 * 24 * 7
    return users.value.filter((u) => {
      if (!u.lastLoginAt) return false
      const t = new Date(u.lastLoginAt).getTime()
      if (Number.isNaN(t)) return false
      return now - t <= sevenDays
    }).length
  })

  // --- Computed Props: Audit ---
  const auditLast10 = computed(() => auditLogs.value.slice(0, 10))
  const rowOf = (it: any) => (it?.raw ?? it) as AdminAuditRow

  // --- Computed Props: Status Colors ---
  const smtpColor = computed(() => {
    const s = settings.value.smtpStatus
    if (s === 'CONNECTED') return 'success'
    if (s === 'DISCONNECTED') return 'error'
    return 'warning'
  })

  const backupStatusColor = computed(() => {
    if (backup.value.lastBackupStatus === 'SUCCESS') return 'success'
    if (backup.value.lastBackupStatus === 'FAILED') return 'error'
    return 'warning'
  })

  // --- Computed Props: Alerts ---
  const alerts = computed(() => {
    const list: { key: string; label: string; color: string }[] = []

    if (settings.value.smtpStatus !== 'CONNECTED') {
      list.push({ key: 'smtp', label: 'SMTP未接続', color: 'error' })
    }
    if (health.value.cpuPercent >= 85) {
      list.push({ key: 'cpu', label: 'CPU高負荷', color: 'warning' })
    }
    if (health.value.memoryPercent >= 85) {
      list.push({ key: 'mem', label: 'メモリ高使用', color: 'warning' })
    }
    if (health.value.storagePercent >= 90) {
      list.push({ key: 'disk', label: '容量不足', color: 'error' })
    }
    if (backup.value.lastBackupStatus === 'FAILED') {
      list.push({ key: 'backup', label: 'バックアップ失敗', color: 'error' })
    }
    return list
  })

  // --- Navigation ---
  const goUsers = () => router.push({ name: ROUTE_NAMES.UI_056 })
  const goSettings = () => router.push({ name: ROUTE_NAMES.UI_062 })
  const goAudit = () => router.push({ name: ROUTE_NAMES.UI_063 })
  const goBackup = () => router.push({ name: ROUTE_NAMES.UI_064 })
  const goApprovalRoute = () =>
    router.push({
      name: ROUTE_NAMES.UI_033,
      query: { from: ROUTE_NAMES.UI_060 }
    })

  return {
    // State
    users,
    auditLogs,
    backup,
    settings,
    health,
    expanded,
    auditHeaders: AUDIT_HEADERS,

    // Computed
    userTotal,
    userActive,
    userRecent,
    auditLast10,
    smtpColor,
    backupStatusColor,
    alerts,

    // Methods
    reloadAll,
    rowOf,
    formatDateTime,

    // Navigation
    goUsers,
    goSettings,
    goAudit,
    goBackup,
    goApprovalRoute
  }
}
