export type SmtpStatus = 'CONNECTED' | 'DISCONNECTED' | 'UNKNOWN'

export type MasterSyncMode = 'MANUAL' | 'DAILY' | 'WEEKLY'

export type LaborInsuranceCode = '361' | '362' | '370'

export type LaborInsuranceRates = Record<LaborInsuranceCode, number>

export interface SystemSettings {
  // Tab 1: Session Settings (mostly read-only)
  inactivityTimeoutMinutes: number // 30 minutes (read-only, env var)
  tokenRefreshIntervalMinutes: number // 30 minutes (read-only)
  concurrentSessionsAllowed: number // 3 devices max (read-only)
  autoLogoutOnBrowserClose: boolean // Off (read-only)

  // Tab 2: File Settings
  maxUploadSizeMB: number // 1-50MB, default 15MB
  allowedFileTypes: string[] // Multi-select
  autoCompressionThresholdMB: number // 5-20MB, default 10MB
  virusScanEnabled: boolean // On/Off toggle

  // Tab 3: Email Settings
  smtpServer: string
  smtpPort: number
  smtpUsername: string
  smtpPassword: string
  fromAddress: string
  safetyOfficerMailList: string[] // Comma-separated or array
  generalAffairsMailList: string[] // Comma-separated or array
  smtpStatus: SmtpStatus

  // Tab 4: Master Data Settings
  syncSchedule: string // Time picker
  syncSourceUrl: string // Text input
  autoSyncEnabled: boolean // Toggle
  lastSyncStatus: string | null // Display only
  lastSyncAt: string | null

  // Tab 5: Maintenance Settings
  maintenanceWindow: string // Configurable
  downtimeNotificationLeadTime: number // Configurable (hours)
  backupSchedule: string // Display only (FR35)
  backupRetention: string // Display only

  // Tab 6: Labor Insurance Settings
  laborInsuranceRates: LaborInsuranceRates
  rateEffectiveDate: string | null // Date picker
}
