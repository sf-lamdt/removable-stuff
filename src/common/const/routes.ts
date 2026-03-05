const ROUTE_NAMES = {
  // Auth routes name
  AUTH_LOGIN: 'login',
  AUTH_FORGOT_PASSWORD: 'forgot-password',

  // Dashboard routes name
  DASHBOARD: 'dashboard',

  // User routes name
  SC_01_01: 'sc-01-01',

  // Project routes name
  SC_03_01: 'sc-03-01', // Project Search & List
  SC_03_02: 'sc-03-02', // Step 1 - Project Basic Info
  SC_03_03: 'sc-03-03', // Step 2 - Work Schedule
  SC_03_04: 'sc-03-04', // Step 3 - RA Mode Decision
  SC_03_05: 'sc-03-05', // Step 4 - RA Precondition
  SC_03_06: 'sc-03-06', // Step 5 - RA Hazard Analysis
  SC_03_07: 'sc-03-07', // Submit Confirmation
  SC_03_08: 'sc-03-08', // Project Detail View
  SC_03_09: 'sc-03-09', // Edit Draft/Awaiting Project
  SC_03_10: 'sc-03-10', // Edit Approved Project

  // Legacy Project route aliases (widely used in codebase)
  UI_010: 'sc-03-01',
  UI_012: 'sc-03-02',
  UI_013: 'sc-03-03',
  UI_014: 'sc-03-04',
  UI_015: 'sc-03-05',
  UI_016: 'sc-03-06',
  UI_016_STEP5: 'sc-03-06-step5',
  UI_017: 'sc-03-07',
  UI_019: 'sc-03-09',
  UI_020: 'sc-03-10',

  // Approval routes
  SC_04_01: 'sc-04-01', // Pending Approval List
  SC_04_02: 'sc-04-02', // Approve/Reject Screen
  SC_04_03: 'sc-04-03', // Approval History
  SC_04_04: 'sc-04-04', // Approval Route View

  // Legacy Approval route aliases
  UI_030: 'sc-04-01',
  UI_031: 'sc-04-02',
  UI_032: 'sc-04-03',
  UI_032_OWN: 'sc-04-03-own',
  UI_033: 'sc-04-04',

  // Safety routes
  SC_02_02: 'sc-02-02', // Safety Dashboard
  SC_05_01: 'sc-05-01', // RA Meeting Management
  SC_05_02: 'sc-05-02', // Completion Reminders
  SC_05_03: 'sc-05-03', // RA Master Data
  SC_05_04: 'sc-05-04', // Safety Reports
  SC_05_05: 'sc-05-05', // Personnel by Date Export
  SC_05_06: 'sc-05-06', // Koji Kanban Template Mgmt

  // Legacy Safety route aliases
  UI_040: 'sc-02-02',
  UI_041: 'sc-05-01',
  UI_042: 'sc-05-02',
  UI_043: 'sc-05-03',
  UI_043_RA: 'sc-05-03-ra',
  UI_044: 'sc-05-04',
  UI_080: 'sc-05-06',

  // Labor Insurance routes
  SC_02_03: 'sc-02-03', // GA Dashboard (Labor Insurance)
  SC_06_02: 'sc-06-02', // Labor Insurance Batch Reports

  // Legacy Labor Insurance route aliases
  UI_050: 'sc-02-03',
  UI_053: 'sc-06-02',
  UI_051: 'sc-02-03',

  // Admin routes
  SC_07_01: 'sc-07-01', // Admin Dashboard
  SC_07_02: 'sc-07-02', // User Create/Edit
  SC_07_03: 'sc-07-03', // External Master Data Sync

  // Legacy Admin route aliases
  UI_060: 'sc-07-01',
  UI_065: 'sc-07-02',
  UI_066: 'sc-07-03',
  UI_062: 'sc-07-01', // System Settings
  UI_070: 'sc-07-01', // Excel Export
  UI_071: 'sc-07-01', // Excel Import

  // Removed/Deferred routes (kept for reference)
  UI_011: 'removed-ui-011',
  UI_021: 'removed-ui-021',
  UI_022: 'removed-ui-022',
  UI_037: 'removed-ui-037',
  UI_045: 'removed-ui-045',
  UI_046: 'removed-ui-046',
  UI_047: 'deferred-ui-047',
  UI_052: 'removed-ui-052',
  UI_056: 'merged-ui-056',
  UI_061: 'merged-ui-061',
  UI_063: 'merged-ui-063',
  UI_064: 'deferred-ui-064',
  UI_090_RA: 'removed-ui-090',
  UI_091_RA: 'removed-ui-091',

  // Notfound route name
  NOT_FOUND: 'not-found'
}

export { ROUTE_NAMES }
