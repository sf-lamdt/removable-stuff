import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'

import type {
  LaborInsuranceStatus,
  DepartmentCode,
  CompletionStatus
} from '../../export/entities/export.entities'

import {
  DEPT_OPTIONS,
  STATUS_OPTIONS,
  WORK_CONTENT_TYPE_OPTIONS,
  COMPLETION_STATUS_OPTIONS,
  formatCurrency
} from '../../consts/laborInsurance.constants'
import { useSearchController } from '../../search/controller/search.controller'

// Helper: Get fiscal year (April to March)
function getFiscalYear(date: Date = new Date()): number {
  const year = date.getFullYear()
  const month = date.getMonth() + 1 // 1-12
  return month >= 4 ? year : year - 1
}

function getFiscalYearRange(fiscalYear: number): { from: string; to: string } {
  const from = `${fiscalYear}-04-01`
  const to = `${fiscalYear + 1}-03-31`
  return { from, to }
}

function getFiscalYearOptions() {
  const current = getFiscalYear()
  const options = []
  for (let i = current - 2; i <= current + 1; i++) {
    options.push({
      title: `${i}年度 (4月～3月)`,
      value: i
    })
  }
  return options
}

// 1. Dashboard Controller (UI-050)
export const useDashboardController = () => {
  const router = useRouter()

  // Re-use search controller logic for project list
  const {
    rows,
    selectedCodes,
    toggle,
    toggleAllVisible,
    allVisibleSelected,
    someVisibleSelected,
    isSelected,
    rowOf,
    statusLabel,
    statusColor,
    batchSetApplied,
    batchUnsetApplied,
    batchSetExcluded,
    workContentTypeLabel,
    snackbar,
    snackText
  } = useSearchController()

  // Fiscal year selector
  const currentFiscalYear = ref(getFiscalYear())
  const fiscalYearOptions = getFiscalYearOptions()

  // v5.7: Updated filters - removed 担当事業所, added 労災作業内容 and 完了登録
  // filters: form values (reactive, user can edit)
  const filters = ref({
    department: 'ALL' as 'ALL' | DepartmentCode,
    status: 'ALL' as 'ALL' | LaborInsuranceStatus,
    workContentType: 'ALL' as 'ALL' | string,
    completionStatus: 'ALL' as CompletionStatus
  })

  // appliedFilters: filters that are actually applied (only updated when search button is clicked)
  const appliedFilters = ref({
    department: 'ALL' as 'ALL' | DepartmentCode,
    status: 'ALL' as 'ALL' | LaborInsuranceStatus,
    workContentType: 'ALL' as 'ALL' | string,
    completionStatus: 'ALL' as CompletionStatus
  })

  // Dialog state for project overview
  const showOverviewDialog = ref(false)
  const selectedProjectForOverview = ref<any>(null)

  // Filter projects by fiscal year and filters
  const filtered = computed(() => {
    const fyRange = getFiscalYearRange(currentFiscalYear.value)
    const f = appliedFilters.value
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return rows.value.filter((r) => {
      // Fiscal year filter: project period overlaps with fiscal year
      const projectFrom = new Date(r.periodFrom)
      const projectTo = new Date(r.periodTo)
      const fyFrom = new Date(fyRange.from)
      const fyTo = new Date(fyRange.to)

      const inFiscalYear =
        (projectFrom >= fyFrom && projectFrom <= fyTo) ||
        (projectTo >= fyFrom && projectTo <= fyTo) ||
        (projectFrom <= fyFrom && projectTo >= fyTo)

      const byDept = f.department === 'ALL' || r.department === f.department
      const byStatus = f.status === 'ALL' || r.status === f.status

      // v5.7: Work content type filter
      const byWorkContent = f.workContentType === 'ALL' || r.workContentType === f.workContentType

      // v5.7: Completion status filter
      let byCompletion = true
      if (f.completionStatus !== 'ALL') {
        if (f.completionStatus === 'COMPLETED') {
          byCompletion = r.projectStatus === 'COMPLETED'
        } else if (f.completionStatus === 'INCOMPLETE') {
          // 未完了: 工事終了日 < today AND status ≠ COMPLETED
          const endDate = r.endDate ? new Date(r.endDate) : null
          if (endDate) {
            endDate.setHours(0, 0, 0, 0)
            byCompletion = endDate < today && r.projectStatus !== 'COMPLETED'
          } else {
            byCompletion = false
          }
        }
      }

      return inFiscalYear && byDept && byStatus && byWorkContent && byCompletion
    })
  })

  const toast = (msg: string) => {
    snackText.value = msg
    snackbar.value = true
  }

  // Navigation
  // UI-051 REMOVED: goSearch now redirects to UI-050 (same as current view)
  const goSearch = () => {
    router.push({ name: ROUTE_NAMES.UI_050 })
  }
  const goExport = () => {
    router.push({ name: ROUTE_NAMES.SC_05_05 })
  }

  // Batch actions
  const handleSetApplied = () => {
    batchSetApplied()
    toast('選択した工事を申請済に設定しました。')
  }

  const handleUnsetApplied = () => {
    batchUnsetApplied()
    toast('選択した工事を未申請に戻しました。')
  }

  // v5.7: Added batch set excluded action
  const handleSetExcluded = () => {
    batchSetExcluded()
    toast('選択した工事を対象外に設定しました。')
  }

  const handleGenerateBatch = () => {
    if (selectedCodes.value.length === 0) {
      toast('工事を選択してください。')
      return
    }
    router.push({ name: ROUTE_NAMES.UI_053 })
  }

  const resetFilters = () => {
    const defaultFilters = {
      department: 'ALL' as 'ALL' | DepartmentCode,
      status: 'ALL' as 'ALL' | LaborInsuranceStatus,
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
      department: filters.value.department,
      status: filters.value.status,
      workContentType: filters.value.workContentType,
      completionStatus: filters.value.completionStatus
    }
    toast(`検索結果: ${filtered.value.length}件`)
  }

  const onRowClick = (_e: any, ctx: any) => {
    const r = rowOf(ctx.item)
    // Convert labor insurance row to project item format for dialog
    selectedProjectForOverview.value = {
      code: r.code,
      name: r.name,
      customer: r.client,
      cm: '-',
      salesPerson: '-',
      period: `${r.periodFrom} ~ ${r.periodTo}`,
      contractAmount: r.contractAmount,
      status: statusLabel(r.status),
      version: 'v1',
      taskCount: 0,
      raMethod: '自社実施',
      hazardCount: 0,
      raMeetingStatus: '未実施',
      manager: '-'
    }
    showOverviewDialog.value = true
  }

  // Handle view detail from dialog
  const handleViewDetail = (project: any) => {
    router.push({
      name: ROUTE_NAMES.UI_016,
      params: { projectCode: project.code },
      query: { from: 'labor-insurance-dashboard' }
    })
  }

  // v5.7: Updated table headers - removed 区分, added 労災作業内容
  const headers = computed(() => {
    return [
      { title: '', key: 'select', sortable: false, width: 48 },
      { title: '工事コード', key: 'code' },
      { title: '工事名称', key: 'name' },
      { title: '客先', key: 'client' },
      { title: '請負金額', key: 'contractAmount' },
      { title: '工事期間', key: 'period', sortable: false },
      { title: '申請状況', key: 'status' },
      { title: '労災作業内容', key: 'workContentType' }
    ]
  })

  return {
    // Fiscal year
    currentFiscalYear,
    fiscalYearOptions,

    // Filters
    filters,
    deptOptions: DEPT_OPTIONS,
    statusOptions: STATUS_OPTIONS,
    workContentTypeOptions: WORK_CONTENT_TYPE_OPTIONS,
    completionStatusOptions: COMPLETION_STATUS_OPTIONS,

    // Project list
    filtered,
    headers,
    selectedCodes,
    allVisibleSelected,
    someVisibleSelected,

    // Actions
    resetFilters,
    performSearch,
    toggle,
    toggleAllVisible,
    isSelected,
    rowOf,
    statusLabel,
    statusColor,
    workContentTypeLabel,
    formatCurrency,
    onRowClick,

    // Batch actions
    handleSetApplied,
    handleUnsetApplied,
    handleSetExcluded,
    handleGenerateBatch,

    // Navigation
    goSearch,
    goExport,

    // UI
    snackbar,
    snackText,

    // Dialog
    showOverviewDialog,
    selectedProjectForOverview,
    handleViewDetail
  }
}
