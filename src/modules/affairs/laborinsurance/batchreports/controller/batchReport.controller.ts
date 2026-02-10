// 3. Batch Report Controller (UI-053)
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { goBackHelper } from '@/common/composables/useGoBack'

import type { BatchFormat } from '../entities/batchReports.entities'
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
  downloadBlob,
  SEARCH_HEADERS
} from '../../consts/laborInsurance.constants'
import { useSearchController } from '@/modules/affairs/laborinsurance/search/controller/search.controller'

export const useBatchController = () => {
  const router = useRouter()
  // Re-use logic similar to search but simpler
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
    workContentTypeLabel,
    formatCurrency,
    snackbar,
    snackText
  } = useSearchController()

  // v5.7: Updated filters - removed 担当事業所, added 労災作業内容 and 完了登録
  const filters = ref({
    dateFrom: '',
    dateTo: '',
    department: 'ALL' as 'ALL' | DepartmentCode,
    status: 'ALL' as 'ALL' | LaborInsuranceStatus,
    workContentType: 'ALL' as 'ALL' | string,
    completionStatus: 'ALL' as CompletionStatus
  })

  // Filter projects
  function toDateOrNull(s?: string | null) {
    if (!s) return null
    const d = new Date(s)
    return Number.isNaN(d.getTime()) ? null : d
  }

  function periodMatch(r: any, from: Date | null, to: Date | null) {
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
    const f = filters.value
    const df = toDateOrNull(f.dateFrom)
    const dt = toDateOrNull(f.dateTo)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return rows.value.filter((r) => {
      const byDate = periodMatch(r, df, dt)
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
          const endDate = r.endDate ? toDateOrNull(r.endDate) : null
          if (endDate) {
            byCompletion = endDate < today && r.projectStatus !== 'COMPLETED'
          } else {
            byCompletion = false
          }
        }
      }

      return byDate && byDept && byStatus && byWorkContent && byCompletion
    })
  })

  const resetFilters = () => {
    filters.value = {
      dateFrom: '',
      dateTo: '',
      department: 'ALL',
      status: 'ALL',
      workContentType: 'ALL',
      completionStatus: 'ALL'
    }
    selectedCodes.value = []
  }

  // Additional state for Modal
  const showFormat = ref(false)

  const openFormat = () => {
    if (selectedCodes.value.length === 0) return
    showFormat.value = true
  }

  // v5.7: Changed to Excel output (.xlsx) instead of PDF
  const generateExcel = (format: BatchFormat) => {
    showFormat.value = false
    const picked = rows.value.filter((r) => selectedCodes.value.includes(r.code))

    // Generate Excel content (simplified - in real app, use proper Excel library)
    const lines = [
      `労災保険 一括報告`,
      `Format: ${format}`,
      `GeneratedAt: ${new Date().toISOString()}`,
      '',
      '工事コード,工事名称,客先,請負金額,工事期間,申請状況,労災作業内容',
      ...picked.map(
        (r) =>
          `${r.code},${r.name},${r.client},${r.contractAmount},${r.periodFrom}～${r.periodTo},${statusLabel(r.status)},${workContentTypeLabel(r.workContentType)}`
      )
    ]

    // Download as Excel (CSV format for demo - in real app, use proper .xlsx)
    downloadBlob(
      lines.join('\n'),
      `labor_insurance_batch_${format}_${new Date().toISOString().split('T')[0]}.xlsx`,
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    )

    snackText.value = 'Excelファイルを生成しました'
    snackbar.value = true
  }

  // v5.7: Go back to Dashboard instead of UI-050
  const goBack = () => goBackHelper(router, ROUTE_NAMES.DASHBOARD)

  // Handle search button click
  const handleSearch = () => {
    // Clear selections when searching (common UX pattern)
    selectedCodes.value = []

    // Show feedback with result count
    const resultCount = filtered.value.length
    snackText.value = `検索結果: ${resultCount}件`
    snackbar.value = true
  }

  // v5.7: Updated table headers - added 労災作業内容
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
    filters,
    filtered,
    selectedCodes,
    toggle,
    toggleAllVisible,
    allVisibleSelected,
    someVisibleSelected,
    isSelected,
    resetFilters,
    rowOf,
    statusLabel,
    statusColor,
    formatCurrency,

    // Batch specific
    showFormat,
    openFormat,
    generateExcel,
    goBack,
    handleSearch,
    deptOptions: DEPT_OPTIONS,
    statusOptions: STATUS_OPTIONS,
    workContentTypeOptions: WORK_CONTENT_TYPE_OPTIONS,
    completionStatusOptions: COMPLETION_STATUS_OPTIONS,
    headers,
    workContentTypeLabel,
    snackbar,
    snackText
  }
}
