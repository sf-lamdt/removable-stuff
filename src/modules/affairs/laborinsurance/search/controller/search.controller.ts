// 2. Search Controller (UI-051)
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { goBackHelper } from '@/common/composables/useGoBack'

import type {
  LaborInsuranceRow,
  LaborInsuranceStatus,
  DepartmentCode,
  CompletionStatus
} from '../../export/entities/export.entities'

import {
  MOCK_ROWS,
  deepClone,
  STATUS_LABELS,
  DEPT_OPTIONS,
  STATUS_OPTIONS,
  WORK_CONTENT_TYPE_OPTIONS,
  COMPLETION_STATUS_OPTIONS,
  formatCurrency,
  SEARCH_HEADERS
} from '../../consts/laborInsurance.constants'
export const useSearchController = () => {
  const router = useRouter()

  // State
  const rows = ref<LaborInsuranceRow[]>(deepClone(MOCK_ROWS))
  const selectedCodes = ref<string[]>([])
  const snackbar = ref(false)
  const snackText = ref('')

  // v5.7: Added workContentType and completionStatus filters
  // filters: form values (reactive, user can edit)
  const filters = ref({
    keyword: '',
    department: 'ALL' as 'ALL' | DepartmentCode,
    status: 'ALL' as 'ALL' | LaborInsuranceStatus,
    amountMin: null as number | null,
    amountMax: null as number | null,
    location: '',
    dateFrom: '',
    dateTo: '',
    workContentType: 'ALL' as 'ALL' | string,
    completionStatus: 'ALL' as CompletionStatus
  })

  // appliedFilters: filters that are actually applied (only updated when search button is clicked)
  const appliedFilters = ref({
    keyword: '',
    department: 'ALL' as 'ALL' | DepartmentCode,
    status: 'ALL' as 'ALL' | LaborInsuranceStatus,
    amountMin: null as number | null,
    amountMax: null as number | null,
    location: '',
    dateFrom: '',
    dateTo: '',
    workContentType: 'ALL' as 'ALL' | string,
    completionStatus: 'ALL' as CompletionStatus
  })

  const rowOf = (it: any) => (it?.raw ?? it) as LaborInsuranceRow

  // Logic Filtering
  function toDateOrNull(s?: string | null) {
    if (!s) return null
    const d = new Date(s)
    return Number.isNaN(d.getTime()) ? null : d
  }

  function periodMatch(r: LaborInsuranceRow, from: Date | null, to: Date | null) {
    if (!from && !to) return true
    const rf = toDateOrNull(r.periodFrom)
    const rt = toDateOrNull(r.periodTo)
    if (!rf || !rt) return true
    const a = rf.getTime()
    const b = rt.getTime()
    const x = from ? from.getTime() : -Infinity
    const y = to ? to.getTime() : Infinity
    return a <= y && b >= x
  }

  const filtered = computed(() => {
    const f = appliedFilters.value
    const kw = f.keyword.trim()
    const df = toDateOrNull(f.dateFrom)
    const dt = toDateOrNull(f.dateTo)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return rows.value.filter((r) => {
      const byKw = !kw || r.code.includes(kw) || r.name.includes(kw) || r.client.includes(kw)
      const byDept = f.department === 'ALL' || r.department === f.department
      const byStatus = f.status === 'ALL' || r.status === f.status
      const minOk = f.amountMin == null || r.contractAmount >= Number(f.amountMin)
      const maxOk = f.amountMax == null || r.contractAmount <= Number(f.amountMax)
      const byLoc = !f.location.trim() || r.location.includes(f.location.trim())
      const byDate = periodMatch(r, df, dt)

      // v5.7: Work content type filter
      const byWorkContent = f.workContentType === 'ALL' || r.workContentType === f.workContentType

      // v5.7: Completion status filter
      let byCompletion = true
      if (f.completionStatus !== 'ALL') {
        if (f.completionStatus === 'COMPLETED') {
          byCompletion = r.projectStatus === 'COMPLETED'
        } else if (f.completionStatus === 'INCOMPLETE') {
          // 未完了: 工事終了日 < today AND status ≠ COMPLETED
          const endDate = r.endDate ? toDateOrNull(r.endDate) : null
          byCompletion = endDate !== null && endDate < today && r.projectStatus !== 'COMPLETED'
        }
      }

      return (
        byKw &&
        byDept &&
        byStatus &&
        minOk &&
        maxOk &&
        byLoc &&
        byDate &&
        byWorkContent &&
        byCompletion
      )
    })
  })

  // Selection Logic
  const isSelected = (code: string) => selectedCodes.value.includes(code)

  const toggle = (code: string) => {
    if (!code) return
    if (isSelected(code)) selectedCodes.value = selectedCodes.value.filter((x) => x !== code)
    else selectedCodes.value = [...selectedCodes.value, code]
  }

  const visibleCodes = computed(() => filtered.value.map((r) => r.code))
  const allVisibleSelected = computed(
    () => visibleCodes.value.length > 0 && visibleCodes.value.every((c) => isSelected(c))
  )
  const someVisibleSelected = computed(() => visibleCodes.value.some((c) => isSelected(c)))

  const toggleAllVisible = (v: boolean | null) => {
    const vis = visibleCodes.value
    if (v) {
      const set = new Set(selectedCodes.value)
      vis.forEach((c) => set.add(c))
      selectedCodes.value = Array.from(set)
    } else {
      selectedCodes.value = selectedCodes.value.filter((c) => !vis.includes(c))
    }
  }

  // Actions
  const resetFilters = () => {
    const defaultFilters = {
      keyword: '',
      department: 'ALL' as 'ALL' | DepartmentCode,
      status: 'ALL' as 'ALL' | LaborInsuranceStatus,
      amountMin: null as number | null,
      amountMax: null as number | null,
      location: '',
      dateFrom: '',
      dateTo: '',
      workContentType: 'ALL' as 'ALL' | string,
      completionStatus: 'ALL' as CompletionStatus
    }
    filters.value = { ...defaultFilters }
    appliedFilters.value = { ...defaultFilters }
    selectedCodes.value = []
  }

  const performSearch = () => {
    // Apply filters from form to appliedFilters
    appliedFilters.value = {
      keyword: filters.value.keyword,
      department: filters.value.department,
      status: filters.value.status,
      amountMin: filters.value.amountMin,
      amountMax: filters.value.amountMax,
      location: filters.value.location,
      dateFrom: filters.value.dateFrom,
      dateTo: filters.value.dateTo,
      workContentType: filters.value.workContentType,
      completionStatus: filters.value.completionStatus
    }
    toast(`検索結果: ${filtered.value.length}件`)
  }

  const applyStatusForSelected = (next: LaborInsuranceStatus) => {
    const set = new Set(selectedCodes.value)
    rows.value = rows.value.map((r) =>
      set.has(r.code) ? { ...r, status: next, updatedAt: new Date().toISOString() } : r
    )
  }

  // v5.7: Updated batch actions
  const batchSetApplied = () => {
    applyStatusForSelected('APPLIED')
    toast('選択項目を申請済に設定しました')
  }
  const batchUnsetApplied = () => {
    applyStatusForSelected('NOT_APPLIED')
    toast('選択項目を未申請に戻しました')
  }
  const batchSetExcluded = () => {
    applyStatusForSelected('EXCLUDED')
    toast('選択項目を対象外に設定しました')
  }

  const exportExcel = () => {
    toast('Excelを出力しました (Demo Mode)')
  }

  const toast = (msg: string) => {
    snackText.value = msg
    snackbar.value = true
  }

  // v5.7: Dialog state for project overview
  const selectedProjectForOverview = ref<any>(null)
  const showProjectOverview = ref(false)

  // Navigation
  const onRowClick = (_e: any, ctx: any) => {
    const r = rowOf(ctx.item)
    // v5.7: Open Project Overview Dialog instead of navigation
    selectedProjectForOverview.value = {
      code: r.code,
      name: r.name,
      customer: r.client,
      period: `${r.periodFrom} ～ ${r.periodTo}`,
      contractAmount: r.contractAmount,
      cm: '', // Will be populated from project detail if needed
      salesPerson: '',
      status: r.projectStatus === 'COMPLETED' ? '完了' : '承認済', // Mock status
      version: 'v1',
      taskCount: 0,
      raMethod: '自社実施',
      hazardCount: 0,
      raMeetingStatus: '未実施'
    }
    showProjectOverview.value = true
  }
  const goBack = () => goBackHelper(router, ROUTE_NAMES.UI_050)
  const goBatch = () => router.push({ name: ROUTE_NAMES.UI_053 })
  // Helpers for View
  const statusLabel = (s: LaborInsuranceStatus) => STATUS_LABELS[s] ?? s
  const statusColor = (s: LaborInsuranceStatus) => {
    if (s === 'NOT_APPLIED') return 'warning'
    if (s === 'APPLIED') return 'info'
    if (s === 'EXCLUDED') return 'grey'
    return 'success'
  }

  // v5.7: Work content type label helper
  const workContentTypeLabel = (type?: string) => {
    if (!type) return '-'
    const option = WORK_CONTENT_TYPE_OPTIONS.find((opt) => opt.value === type)
    return option?.title ?? type
  }

  return {
    rows,
    filtered,
    filters,
    selectedCodes,
    deptOptions: DEPT_OPTIONS,
    statusOptions: STATUS_OPTIONS,
    workContentTypeOptions: WORK_CONTENT_TYPE_OPTIONS,
    completionStatusOptions: COMPLETION_STATUS_OPTIONS,
    headers: SEARCH_HEADERS,
    allVisibleSelected,
    someVisibleSelected,
    snackbar,
    snackText,
    selectedProjectForOverview,
    showProjectOverview,

    resetFilters,
    performSearch,
    toggle,
    toggleAllVisible,
    isSelected,
    batchSetApplied,
    batchUnsetApplied,
    batchSetExcluded,
    onRowClick,
    goBack,
    goBatch,
    rowOf,
    statusLabel,
    statusColor,
    workContentTypeLabel,
    formatCurrency
  }
}
