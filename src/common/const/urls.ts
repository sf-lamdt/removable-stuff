const API_URLS = {
  // ==================== Phase 0: Auth ====================
  AUTH_LOGIN: '/auth/login',
  AUTH_SSO: '/api/v1/auth/sso',
  AUTH_LOGOUT: '/api/v1/auth/logout',
  AUTH_REFRESH: '/api/v1/auth/refresh',
  AUTH_ME: '/api/v1/auth/me',

  // ==================== Phase 1: Masters ====================
  MASTERS_ORGANIZATIONS: '/api/v1/masters/organizations',
  MASTERS_USERS: '/api/v1/masters/users',
  MASTERS_CUSTOMERS: '/api/v1/masters/customers',
  MASTERS_LOCATIONS: '/api/v1/masters/locations',
  MASTERS_CONTRACTORS: '/api/v1/masters/contractors',
  MASTERS_HAZARDS: '/api/v1/masters/hazards',
  MASTERS_MITIGATIONS: '/api/v1/masters/mitigations',
  MASTERS_WORK_TYPES: '/api/v1/masters/work-types',
  MASTERS_REPORT_SHEET_CONFIG: '/api/v1/masters/report-sheet-config',
  MASTERS_INQUIRY: '/api/v1/masters/inquiry',

  // ==================== Phase 1: Project CRUD ====================
  PROJECT_LIST: '/api/v1/projects',
  PROJECT_CREATE: '/api/v1/projects',
  PROJECT_DETAIL: '/api/v1/projects/:id',
  PROJECT_OVERVIEW: '/api/v1/projects/:id/overview',
  PROJECT_DELETE: '/api/v1/projects/:id',
  PROJECT_COPY: '/api/v1/projects/:id/copy',
  PROJECT_HANDOVER: '/api/v1/projects/:id/handover',
  PROJECT_COMPLETE: '/api/v1/projects/:id/complete',

  // ==================== Phase 1: Project Versions ====================
  PROJECT_VERSIONS: '/api/v1/projects/:id/versions',
  PROJECT_VERSION_DETAIL: '/api/v1/projects/:id/versions/:v',
  PROJECT_VERSION_CREATE: '/api/v1/projects/:id/versions',

  // ==================== Phase 1: Project Steps ====================
  PROJECT_BASIC_INFO: '/api/v1/projects/:id/versions/:v/basic-info',
  PROJECT_SCHEDULE: '/api/v1/projects/:id/versions/:v/schedule',
  PROJECT_RA_SUMMARY: '/api/v1/projects/:id/versions/:v/ra/summary',
  PROJECT_RA_MODE: '/api/v1/projects/:id/versions/:v/ra/mode',
  PROJECT_RA_UPLOAD: '/api/v1/projects/:id/versions/:v/ra/upload',
  PROJECT_RA_DOWNLOAD: '/api/v1/projects/:id/versions/:v/ra/download',
  PROJECT_RA_PRECONDITIONS: '/api/v1/projects/:id/versions/:v/ra/preconditions',
  PROJECT_RA_ASSESSMENT: '/api/v1/projects/:id/versions/:v/ra/assessment',

  // ==================== Phase 2: Approval ====================
  APPROVAL_SUBMIT: '/api/v1/projects/:id/submit',
  APPROVAL_PENDING: '/api/v1/approvals/pending',
  APPROVAL_APPROVE: '/api/v1/projects/:id/approval/approve',
  APPROVAL_REJECT: '/api/v1/projects/:id/approval/reject',
  APPROVAL_HISTORY: '/api/v1/projects/:id/approval/history',
  APPROVAL_MY_HISTORY: '/api/v1/approvals/my-history',
  APPROVAL_ROUTE: '/api/v1/projects/:id/approval-route',

  // ==================== Phase 2: Delete Request ====================
  DELETE_REQUEST: '/api/v1/projects/:id/delete-request',
  DELETE_STAGE1_APPROVE: '/api/v1/projects/:id/delete-request/stage1/approve',
  DELETE_STAGE1_REJECT: '/api/v1/projects/:id/delete-request/stage1/reject',
  DELETE_STAGE2_APPROVE: '/api/v1/projects/:id/delete-request/stage2/approve',
  DELETE_STAGE2_REJECT: '/api/v1/projects/:id/delete-request/stage2/reject',

  // ==================== Phase 3: Dashboard ====================
  DASHBOARD_PROJECTS: '/api/v1/dashboard/projects',
  DASHBOARD_SAFETY: '/api/v1/dashboard/safety',
  DASHBOARD_LABOR_INSURANCE: '/api/v1/dashboard/labor-insurance',

  // ==================== Phase 4: Safety ====================
  SAFETY_RA_MEETINGS: '/api/v1/safety/ra-meetings',
  SAFETY_RA_MEETINGS_BATCH_UPDATE: '/api/v1/safety/ra-meetings/batch-update',
  SAFETY_COMPLETION_REMINDERS: '/api/v1/safety/completion-reminders',
  SAFETY_COMPLETION_REMINDERS_SEND: '/api/v1/safety/completion-reminders/send',
  SAFETY_RA_MASTERS: '/api/v1/safety/ra-masters',
  SAFETY_REPORT_DATA: '/api/v1/safety/report-data',
  SAFETY_PERSONNEL_BY_DATE: '/api/v1/safety/personnel-by-date',
  SAFETY_KOJI_KANBAN: '/api/v1/safety/koji-kanban',
  SAFETY_KOJI_KANBAN_UPLOAD: '/api/v1/safety/koji-kanban/upload',
  SAFETY_KOJI_KANBAN_DOWNLOAD: '/api/v1/safety/koji-kanban/download',
  SAFETY_KOJI_KANBAN_HISTORY: '/api/v1/safety/koji-kanban/history',
  SAFETY_SHEET_CONFIG_SAVE: '/api/v1/safety/sheet-config/save',
  SAFETY_SHEET_CONFIG_DELETE: '/api/v1/safety/sheet-config/:id',

  // ==================== Phase 5: Labor Insurance ====================
  LABOR_INSURANCE_PROJECTS: '/api/v1/labor-insurance/projects',
  LABOR_INSURANCE_BATCH_UPDATE: '/api/v1/labor-insurance/projects/batch-update',
  LABOR_INSURANCE_BATCH_REPORT: '/api/v1/labor-insurance/batch-report',

  // ==================== Phase 6: Admin ====================
  ADMIN_USERS: '/api/v1/admin/users',
  ADMIN_USER_DETAIL: '/api/v1/admin/users/:id',
  ADMIN_USER_DEACTIVATE: '/api/v1/admin/users/:id/deactivate',
  ADMIN_USERS_IMPORT: '/api/v1/admin/users/import',
  ADMIN_SETTINGS: '/api/v1/admin/settings',
  ADMIN_SETTINGS_EMAIL_TEST: '/api/v1/admin/settings/email/test',
  ADMIN_TEMPLATES_EXPORT: '/api/v1/admin/templates/export',
  ADMIN_TEMPLATES_IMPORT: '/api/v1/admin/templates/import',
  ADMIN_AUDIT_LOGS: '/api/v1/admin/audit-logs',
  ADMIN_EMAIL_TEMPLATES: '/api/v1/admin/email-templates',
  ADMIN_EMAIL_TEMPLATE_DETAIL: '/api/v1/admin/email-templates/:templateCode',
  ADMIN_MASTER_SYNC_DASHBOARD: '/api/v1/admin/master-sync/dashboard',
  ADMIN_MASTER_SYNC_UPLOAD: '/api/v1/admin/master-sync/:entity/upload',
  ADMIN_MASTER_SYNC_CONFIRM: '/api/v1/admin/master-sync/:entity/confirm',
  ADMIN_MASTER_SYNC_HISTORY: '/api/v1/admin/master-sync/history',
  ADMIN_MASTER_SYNC_TEMPLATE: '/api/v1/admin/master-sync/:entity/template',

  // ==================== Exports ====================
  EXPORT_SIGNBOARD: '/api/v1/exports/signboard',
  EXPORT_RA_RECORDS: '/api/v1/exports/ra-records',
  EXPORT_RA_DATA: '/api/v1/exports/ra-data',
  EXPORT_PERSONNEL_BY_DATE: '/api/v1/exports/personnel-by-date',
  EXPORT_LABOR_INSURANCE_BATCH: '/api/v1/exports/labor-insurance-batch',
  EXPORT_PROJECT_LIST: '/api/v1/exports/project-list',
  EXPORT_AUDIT_LOG: '/api/v1/exports/audit-log',

  // ==================== Imports ====================
  IMPORT_RA_MASTER: '/api/v1/imports/ra-master'
}

export { API_URLS }
