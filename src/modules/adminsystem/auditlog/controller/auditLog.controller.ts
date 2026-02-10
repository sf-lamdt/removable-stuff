import { computed, ref } from 'vue'
import { ACTION_TYPE_OPTIONS, AUDIT_LOG_HEADERS } from '../consts/auditLog.constants'
import type { AuditLogFilter, AuditLogItem, AuditActionType } from '../entities/entities'

export const useAuditLogController = () => {
  // --- Constants ---
  const actionTypes = ACTION_TYPE_OPTIONS
  const headers = AUDIT_LOG_HEADERS

  // --- State ---
  const logs = ref<AuditLogItem[]>([
    {
      id: '1',
      timestamp: '2025/12/25 09:01:12',
      user: '山田太郎',
      action: 'LOGIN',
      target: 'SYSTEM',
      details: 'ログイン成功（IP: 10.0.0.12）'
    },
    {
      id: '2',
      timestamp: '2025/12/25 09:05:44',
      user: '佐藤次郎',
      action: 'UPDATE',
      target: 'PROJECT K2025-001',
      details: '工事情報を更新（期間/担当者）'
    },
    {
      id: '3',
      timestamp: '2025/12/25 09:09:10',
      user: '管理者',
      action: 'EXPORT',
      target: 'EXCEL_EXPORT',
      details: 'Excelエクスポート実行（Type: Signboard）'
    }
  ])

  const filters = ref<AuditLogFilter>({
    user: '',
    actionType: 'ALL',
    dateFrom: '',
    dateTo: '',
    target: ''
  })

  const expanded = ref<string[]>([])

  // --- Computed ---
  const filteredLogs = computed(() => {
    const f = filters.value
    return logs.value.filter((x) => {
      const byUser = !f.user || x.user.includes(f.user)
      const byType = f.actionType === 'ALL' || x.action === f.actionType
      const byTarget = !f.target || x.target.includes(f.target)

      const datePart = x.timestamp.slice(0, 10).replace(/\//g, '-') // YYYY-MM-DD
      const byFrom = !f.dateFrom || datePart >= f.dateFrom
      const byTo = !f.dateTo || datePart <= f.dateTo

      return byUser && byType && byTarget && byFrom && byTo
    })
  })

  // --- Methods ---
  const getRow = (item: any): AuditLogItem => {
    return (item?.raw ?? item) as AuditLogItem
  }

  const applySearch = () => {
    // Logic fetch API if needed
  }

  const resetFilters = () => {
    filters.value = { user: '', actionType: 'ALL', dateFrom: '', dateTo: '', target: '' }
    expanded.value = []
  }

  const onClickRow = (_event: Event, payload: any) => {
    const row = getRow(payload.item)
    const id = row.id
    const idx = expanded.value.indexOf(id)
    if (idx >= 0) expanded.value.splice(idx, 1)
    else expanded.value.push(id)
  }

  const actionColor = (a: AuditActionType) => {
    if (a === 'DELETE' || a === 'REJECT') return 'error'
    if (a === 'APPROVE' || a === 'BACKUP' || a === 'RESTORE') return 'success'
    if (a === 'LOGIN' || a === 'LOGOUT') return 'info'
    return 'primary'
  }

  const exportCsv = () => {
    const rows = filteredLogs.value
    const headers = ['Timestamp', 'User', 'Action', 'Target', 'Details']

    const escape = (v: string) => `"${String(v ?? '').replace(/"/g, '""')}"`
    const csv = [
      headers.join(','),
      ...rows.map((r) => [r.timestamp, r.user, r.action, r.target, r.details].map(escape).join(','))
    ].join('\n')

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `audit_log_${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return {
    // State
    filters,
    expanded,
    actionTypes,
    headers,

    // Computed
    filteredLogs,

    // Methods
    getRow,
    applySearch,
    resetFilters,
    onClickRow,
    actionColor,
    exportCsv
  }
}
