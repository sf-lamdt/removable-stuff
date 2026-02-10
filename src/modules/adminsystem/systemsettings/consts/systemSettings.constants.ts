import type { MasterSyncMode, SystemSettings } from '../entities/systemSettings.entities'

export const STORAGE_KEY_SYSTEM_SETTINGS = 'SYSTEM_SETTINGS'

export const MASTER_SYNC_MODE_OPTIONS: Array<{ title: string; value: MasterSyncMode }> = [
  { title: '手動（Manual）', value: 'MANUAL' },
  { title: '毎日（Daily）', value: 'DAILY' },
  { title: '毎週（Weekly）', value: 'WEEKLY' }
]

export const TIME_OPTIONS = Array.from({ length: 24 }, (_, h) => {
  const hh = String(h).padStart(2, '0')
  return `${hh}:00`
})

export const EXTENSION_OPTIONS = ['xlsx', 'xls', 'pdf', 'jpg', 'png', 'doc', 'docx']

export const DEFAULT_SYSTEM_SETTINGS: SystemSettings = {
  // Tab 1: Session Settings (read-only, from env)
  inactivityTimeoutMinutes: 30,
  tokenRefreshIntervalMinutes: 30,
  concurrentSessionsAllowed: 3,
  autoLogoutOnBrowserClose: false,

  // Tab 2: File Settings
  maxUploadSizeMB: 15,
  allowedFileTypes: ['xlsx', 'xls', 'pdf', 'jpg', 'png', 'doc', 'docx'],
  autoCompressionThresholdMB: 10,
  virusScanEnabled: true,

  // Tab 3: Email Settings
  smtpServer: 'smtp.example.com',
  smtpPort: 587,
  smtpUsername: '',
  smtpPassword: '',
  fromAddress: 'noreply@example.com',
  safetyOfficerMailList: [],
  generalAffairsMailList: [],
  smtpStatus: 'UNKNOWN',

  // Tab 4: Master Data Settings
  syncSchedule: '02:00',
  syncSourceUrl: 'https://master.example.com/api/sync',
  autoSyncEnabled: true,
  lastSyncStatus: null,
  lastSyncAt: null,

  // Tab 5: Maintenance Settings
  maintenanceWindow: '毎週日曜 2:00-4:00',
  downtimeNotificationLeadTime: 24, // hours
  backupSchedule: '毎日 3:00 (自動)',
  backupRetention: '30日間',

  // Tab 6: Labor Insurance Settings
  laborInsuranceRates: {
    '361': 0.0,
    '362': 0.0,
    '370': 0.0
  },
  rateEffectiveDate: null
}
