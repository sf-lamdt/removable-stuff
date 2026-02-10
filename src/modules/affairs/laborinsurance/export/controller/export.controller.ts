import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { goBackHelper } from '@/common/composables/useGoBack'

import type { LaborInsuranceRow, PreviewRow, DepartmentCode } from '../entities/export.entities'

import {
  MOCK_ROWS,
  deepClone,
  downloadBlob,
  DEPT_OPTIONS
} from '../../consts/laborInsurance.constants'

// Helper: Get responsible office name from department
function getResponsibleOfficeName(dept: DepartmentCode): string {
  const map: Record<string, string> = {
    TOKYO: '東京事業所',
    OSAKA: '大阪事業所',
    NAGOYA: '名古屋事業所',
    OTHER: 'その他事業所'
  }
  return map[dept] || 'その他事業所'
}

// 4. Export Controller (UI-054)
export const useExportController = () => {
  const router = useRouter()

  const rows = ref<LaborInsuranceRow[]>(deepClone(MOCK_ROWS))

  // v5.7: Updated filters - removed 担当事業所
  const filters = ref({
    dateFrom: '',
    dateTo: '',
    department: 'ALL' as 'ALL' | DepartmentCode
  })

  const selectedCodes = ref<string[]>([])
  const preview = ref<PreviewRow[]>([])
  const snackbar = ref(false)
  const snackText = ref('')

  // Helper dates
  function toDate(s: string) {
    const d = new Date(s)
    return Number.isNaN(d.getTime()) ? null : d
  }
  function formatYMD(d: Date) {
    const yyyy = d.getFullYear()
    const mm = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    return `${yyyy}-${mm}-${dd}`
  }
  function formatDateDisplay(dateStr: string) {
    const d = new Date(dateStr)
    return `${d.getMonth() + 1}/${d.getDate()}`
  }
  function eachDay(from: Date, to: Date) {
    const out: Date[] = []
    const cur = new Date(from)
    cur.setHours(0, 0, 0, 0)
    const end = new Date(to)
    end.setHours(0, 0, 0, 0)
    while (cur.getTime() <= end.getTime()) {
      out.push(new Date(cur))
      cur.setDate(cur.getDate() + 1)
    }
    return out
  }

  // Filter projects
  const filtered = computed(() => {
    const f = filters.value
    const df = toDate(f.dateFrom)
    const dt = toDate(f.dateTo)

    return rows.value.filter((r) => {
      // Date filter: project period overlaps with filter period
      const projectFrom = toDate(r.periodFrom)
      const projectTo = toDate(r.periodTo)
      if (df && projectTo && projectTo < df) return false
      if (dt && projectFrom && projectFrom > dt) return false

      const byDept = f.department === 'ALL' || r.department === f.department
      // Note: responsibleOffice filter would need to be added to entity if needed

      return byDept
    })
  })

  // Build preview data (daily breakdown per project)
  const buildPreview = () => {
    preview.value = []
    selectedCodes.value = []

    const df = toDate(filters.value.dateFrom)
    const dt = toDate(filters.value.dateTo)
    if (!df || !dt) {
      snackText.value = '日付範囲を入力してください。'
      snackbar.value = true
      return
    }
    if (df.getTime() > dt.getTime()) {
      snackText.value = '開始日は終了日より前にしてください。'
      snackbar.value = true
      return
    }

    const projects = filtered.value
    if (projects.length === 0) {
      snackText.value = '条件に一致する工事がありません。'
      snackbar.value = true
      return
    }

    const days = eachDay(df, dt)
    const out: PreviewRow[] = []

    projects.forEach((p) => {
      days.forEach((d) => {
        // Only include days within project period
        const projectFrom = toDate(p.periodFrom)
        const projectTo = toDate(p.periodTo)
        if (projectFrom && d < projectFrom) return
        if (projectTo && d > projectTo) return

        // Mock worker count (random between 5-20)
        const workerCount = Math.floor(Math.random() * 16) + 5

        out.push({
          date: formatYMD(d),
          projectCode: p.code,
          projectName: p.name,
          location: p.location,
          workerCount,
          department: getResponsibleOfficeName(p.department) // v5.7: Use department name
        })
      })
    })

    preview.value = out
  }

  // Selection logic
  const isSelected = (code: string) => selectedCodes.value.includes(code)

  const toggle = (code: string) => {
    if (!code) return
    if (isSelected(code)) {
      selectedCodes.value = selectedCodes.value.filter((x) => x !== code)
    } else {
      selectedCodes.value = [...selectedCodes.value, code]
    }
  }

  const visibleCodes = computed(() => {
    const set = new Set<string>()
    preview.value.forEach((r) => set.add(`${r.projectCode}-${r.date}`))
    return Array.from(set)
  })

  const allVisibleSelected = computed(() => {
    const vis = visibleCodes.value
    return vis.length > 0 && vis.every((c) => isSelected(c))
  })

  const someVisibleSelected = computed(() => {
    const vis = visibleCodes.value
    return vis.some((c) => isSelected(c))
  })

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

  const resetFilters = () => {
    filters.value = {
      dateFrom: '',
      dateTo: '',
      department: 'ALL'
    }
    preview.value = []
    selectedCodes.value = []
  }

  function escapeCsv(v: string | number) {
    const s = String(v ?? '')
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return `"${s.replace(/"/g, '""')}"`
    }
    return s
  }

  const exportExcel = () => {
    if (selectedCodes.value.length === 0) {
      snackText.value = '行を選択してください。'
      snackbar.value = true
      return
    }

    const selectedRows = preview.value.filter((r) =>
      selectedCodes.value.includes(`${r.projectCode}-${r.date}`)
    )

    // v5.7: Changed header from 担当事業所 to 部署
    const header = ['工事コード', '工事名称', '工事場所', '日付', '作業人数', '部署']
    const lines = [
      header.join(','),
      ...selectedRows.map((r) =>
        [r.projectCode, r.projectName, r.location, r.date, String(r.workerCount), r.department]
          .map(escapeCsv)
          .join(',')
      )
    ]
    downloadBlob(lines.join('\n'), 'personnel_export.csv', 'text/csv;charset=utf-8;')

    snackText.value = 'Excelを出力しました（仮）'
    snackbar.value = true
  }

  // v5.7: Go back to Dashboard instead of UI-050
  const goBack = () => goBackHelper(router, ROUTE_NAMES.DASHBOARD)

  // v5.7: Updated table headers - changed 担当事業所 to 部署
  const headers = computed(() => {
    return [
      { title: '', key: 'select', sortable: false, width: 48 },
      { title: '工事コード', key: 'projectCode' },
      { title: '工事名称', key: 'projectName' },
      { title: '工事場所', key: 'location' },
      { title: '日付', key: 'date' },
      { title: '作業人数', key: 'workerCount' },
      { title: '部署', key: 'department' }
    ]
  })

  return {
    filters,
    deptOptions: DEPT_OPTIONS,
    filtered,
    preview,
    headers,
    selectedCodes,
    allVisibleSelected,
    someVisibleSelected,
    snackbar,
    snackText,

    resetFilters,
    buildPreview,
    toggle,
    toggleAllVisible,
    isSelected,
    formatDateDisplay,
    exportExcel,
    goBack
  }
}
