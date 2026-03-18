import type {
  GetSettingsResponseDTO,
  UpdateSettingsResponseDTO,
  TestEmailResponseDTO,
} from './types'

export const mockGetSettingsResponse: GetSettingsResponseDTO = {
  session: {
    inactivityTimeoutMinutes: 30,
    tokenRefreshMinutes: 15,
    warningBeforeLogout: true,
    maxConcurrentSessions: 3,
    autoLogoutOnClose: false,
    editable: true,
  },
  file: {
    maxUploadSizeMb: 10,
    allowedFileTypes: ['.xlsx', '.xls', '.csv', '.pdf', '.png', '.jpg'],
    editable: true,
  },
  email: {
    smtpServer: 'smtp.meiji-denki.co.jp',
    smtpPort: 587,
    smtpUsername: 'cms-notify@meiji-denki.co.jp',
    fromAddress: 'cms-notify@meiji-denki.co.jp',
    soMailList: 'so-group@meiji-denki.co.jp',
    gaMailList: 'ga-group@meiji-denki.co.jp',
    approvalNotificationStrategy: {
      primaryApprover: true,
      deputy1: true,
      deputy2: false,
    },
    editable: true,
  },
  laborInsurance: {
    rate361: 9.5,
    rate362: 12.0,
    rate370: 15.0,
    effectiveDate: '2026-04-01',
    rateHistory: [
      {
        effectiveDate: '2026-04-01',
        rate361: 9.5,
        rate362: 12.0,
        rate370: 15.0,
        updatedByName: '田中 太郎',
        updatedAt: '2026-03-15T10:00:00Z',
      },
      {
        effectiveDate: '2025-04-01',
        rate361: 9.0,
        rate362: 11.5,
        rate370: 14.5,
        updatedByName: '松本 真理',
        updatedAt: '2025-03-20T09:00:00Z',
      },
      {
        effectiveDate: '2024-04-01',
        rate361: 8.5,
        rate362: 11.0,
        rate370: 14.0,
        updatedByName: '松本 真理',
        updatedAt: '2024-03-18T14:00:00Z',
      },
    ],
    editable: true,
  },
  exportTemplates: [
    {
      templateType: 'PROJECT_LIST',
      fileName: 'project_list_template_v2.xlsx',
      uploadedAt: '2026-01-15T09:00:00Z',
      uploadedByName: '田中 太郎',
    },
    {
      templateType: 'RA_REPORT',
      fileName: 'ra_report_template_v3.xlsx',
      uploadedAt: '2026-02-01T10:30:00Z',
      uploadedByName: '佐藤 花子',
    },
    {
      templateType: 'LABOR_INSURANCE',
      fileName: null,
      uploadedAt: null,
      uploadedByName: null,
    },
  ],
  importTemplates: [
    {
      templateType: 'USER_IMPORT',
      fileName: 'user_import_template_v1.xlsx',
      uploadedAt: '2025-12-01T08:00:00Z',
      uploadedByName: '松本 真理',
    },
    {
      templateType: 'HAZARD_IMPORT',
      fileName: 'hazard_import_template_v2.xlsx',
      uploadedAt: '2026-01-20T11:00:00Z',
      uploadedByName: '鈴木 一郎',
    },
    {
      templateType: 'MEASURE_IMPORT',
      fileName: 'measure_import_template_v1.xlsx',
      uploadedAt: '2026-01-20T11:30:00Z',
      uploadedByName: '鈴木 一郎',
    },
  ],
}

export const mockUpdateSettingsResponse: UpdateSettingsResponseDTO = {
  updatedCategories: ['email', 'laborInsurance'],
  updatedAt: '2026-03-18T10:00:00Z',
}

export const mockTestEmailResponse: TestEmailResponseDTO = {
  sentTo: 'admin@meiji-denki.co.jp',
  sentAt: '2026-03-18T10:05:00Z',
}
