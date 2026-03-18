/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface UpdateSettingsRequestDTO {
  email?: {
    smtpServer?: string
    smtpPort?: number
    smtpUsername?: string
    smtpPassword?: string
    fromAddress?: string
    soMailList?: string
    gaMailList?: string
  }
  laborInsurance?: {
    rate361?: number
    rate362?: number
    rate370?: number
    effectiveDate?: string
  }
}

// ==================== DTOs ====================

export interface RateHistoryDTO {
  effectiveDate: string
  rate361: number
  rate362: number
  rate370: number
  updatedByName: string
  updatedAt: string
}

export interface TemplateInfoDTO {
  templateType: string
  fileName: string | null
  uploadedAt: string | null
  uploadedByName: string | null
}

export interface GetSettingsResponseDTO {
  session: {
    inactivityTimeoutMinutes: number
    tokenRefreshMinutes: number
    warningBeforeLogout: boolean
    maxConcurrentSessions: number
    autoLogoutOnClose: boolean
    editable: boolean
  }
  file: {
    maxUploadSizeMb: number
    allowedFileTypes: string[]
    editable: boolean
  }
  email: {
    smtpServer: string
    smtpPort: number
    smtpUsername: string
    fromAddress: string
    soMailList: string
    gaMailList: string
    approvalNotificationStrategy: {
      primaryApprover: boolean
      deputy1: boolean
      deputy2: boolean
    }
    editable: boolean
  }
  laborInsurance: {
    rate361: number
    rate362: number
    rate370: number
    effectiveDate: string
    rateHistory: RateHistoryDTO[]
    editable: boolean
  }
  exportTemplates: TemplateInfoDTO[]
  importTemplates: TemplateInfoDTO[]
}

export interface UpdateSettingsResponseDTO {
  updatedCategories: string[]
  updatedAt: string
}

export interface TestEmailResponseDTO {
  sentTo: string
  sentAt: string
}
