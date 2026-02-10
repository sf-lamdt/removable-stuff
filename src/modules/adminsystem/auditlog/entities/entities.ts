export type AuditActionType =
  | 'LOGIN'
  | 'LOGOUT'
  | 'CREATE'
  | 'UPDATE'
  | 'DELETE'
  | 'EXPORT'
  | 'IMPORT'
  | 'APPROVE'
  | 'REJECT'
  | 'BACKUP'
  | 'RESTORE'

export type AuditLogItem = {
  id: string
  timestamp: string
  user: string
  action: AuditActionType
  target: string
  details: string
}

export type AuditLogFilter = {
  user: string
  actionType: AuditActionType | 'ALL'
  dateFrom: string // YYYY-MM-DD
  dateTo: string // YYYY-MM-DD
  target: string
}
