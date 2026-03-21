/**
 * CALENDAR CONTROLLER (P-08-04)
 *
 * Composable managing calendar state and actions.
 * Used in SC-03-03 (Gantt schedule), SC-05-05 (Personnel by Date).
 *
 * This controller is the **ONLY** layer allowed to use:
 * - Vue reactivity APIs (ref, reactive, computed)
 * - Vue Router (useRouter)
 * - Pinia stores (useToast)
 */

import { ref, computed } from 'vue'
import type {
  CalendarConfig,
  CalendarTask,
  CalendarDateCell
} from '../entities/entities'
import {
  WEEKDAY_HEADERS,
  WEEKEND_INDICES,
  CALENDAR_DEFAULTS
} from '../consts/calendar.constants'
import { useToast } from '@/common/composables/useToast'

// ==================== Helper: Generate Unique ID ====================

let taskIdCounter = 0
const generateTaskId = (): string => `task-${Date.now()}-${++taskIdCounter}`

// ==================== Helper: Date Utilities ====================

const formatDate = (date: Date): string => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const getDaysInMonth = (year: number, month: number): number =>
  new Date(year, month, 0).getDate()

const isDateInPeriod = (
  dateStr: string,
  startDate?: string,
  endDate?: string
): boolean => {
  if (!startDate || !endDate) return true
  return dateStr >= startDate && dateStr <= endDate
}

const isToday = (dateStr: string): boolean => {
  const today = new Date()
  return (
    dateStr ===
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  )
}

// ==================== Controller ====================

export const useCalendarController = (config: CalendarConfig) => {
  const toast = useToast()

  // ==================== Config ====================
  const mode = config.mode ?? 'gantt'
  const projectStartDate = config.projectStartDate
  const projectEndDate = config.projectEndDate
  const showDailyTotals = config.showDailyTotals ?? true
  const readOnly = config.readOnly ?? false

  // ==================== Navigation State ====================
  const currentYear = ref(
    config.initialYear ?? CALENDAR_DEFAULTS.initialYear
  )
  const currentMonth = ref(
    config.initialMonth ?? CALENDAR_DEFAULTS.initialMonth
  )

  // ==================== Tasks State (Gantt Mode) ====================
  const tasks = ref<CalendarTask[]>([])

  // ==================== Selection State (Datepicker Mode) ====================
  const selectedDate = ref<string | null>(config.selectedDate ?? null)

  // ==================== UI State ====================
  const isLoading = ref(false)
  const editingCell = ref<{ date: string; taskId: string } | null>(null)
  const editingValue = ref<string>('')

  // ==================== Computed: Month Label ====================

  const monthLabel = computed(() => {
    return `${currentYear.value}年${currentMonth.value}月`
  })

  // ==================== Computed: Calendar Grid ====================

  const calendarCells = computed((): CalendarDateCell[][] => {
    const year = currentYear.value
    const month = currentMonth.value
    const daysInMonth = getDaysInMonth(year, month)
    const firstDayOfWeek = new Date(year, month - 1, 1).getDay()

    const cells: CalendarDateCell[] = []

    // Fill leading empty cells from previous month
    for (let i = 0; i < firstDayOfWeek; i++) {
      const prevDate = new Date(year, month - 1, -firstDayOfWeek + i + 1)
      const dateStr = formatDate(prevDate)
      cells.push({
        date: dateStr,
        day: prevDate.getDate(),
        dayOfWeek: i,
        inPeriod: false,
        isWeekend: WEEKEND_INDICES.has(i),
        isToday: false,
        count: 0,
        editing: false
      })
    }

    // Fill current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month - 1, day)
      const dateStr = formatDate(date)
      const dayOfWeek = date.getDay()

      cells.push({
        date: dateStr,
        day,
        dayOfWeek,
        inPeriod: isDateInPeriod(dateStr, projectStartDate, projectEndDate),
        isWeekend: WEEKEND_INDICES.has(dayOfWeek),
        isToday: isToday(dateStr),
        count: 0,
        editing: false
      })
    }

    // Fill trailing cells to complete last week
    const remainder = cells.length % CALENDAR_DEFAULTS.gridColumns
    if (remainder !== 0) {
      const nextMonthDays = CALENDAR_DEFAULTS.gridColumns - remainder
      for (let i = 1; i <= nextMonthDays; i++) {
        const nextDate = new Date(year, month, i)
        const dateStr = formatDate(nextDate)
        cells.push({
          date: dateStr,
          day: i,
          dayOfWeek: (cells.length % CALENDAR_DEFAULTS.gridColumns),
          inPeriod: false,
          isWeekend: WEEKEND_INDICES.has(cells.length % CALENDAR_DEFAULTS.gridColumns),
          isToday: false,
          count: 0,
          editing: false
        })
      }
    }

    // Chunk into weeks (rows)
    const weeks: CalendarDateCell[][] = []
    for (let i = 0; i < cells.length; i += CALENDAR_DEFAULTS.gridColumns) {
      weeks.push(cells.slice(i, i + CALENDAR_DEFAULTS.gridColumns))
    }

    return weeks
  })

  // ==================== Computed: Daily Totals ====================

  const dailyTotals = computed((): Record<string, number> => {
    if (mode !== 'gantt') return {}
    const totals: Record<string, number> = {}
    for (const task of tasks.value) {
      for (const [date, count] of Object.entries(task.dateOverrides)) {
        totals[date] = (totals[date] ?? 0) + count
      }
      // Tasks without explicit overrides contribute defaultCount across all in-period dates
      for (const week of calendarCells.value) {
        for (const cell of week) {
          if (cell.inPeriod && !task.dateOverrides[cell.date]) {
            totals[cell.date] = (totals[cell.date] ?? 0) + task.defaultCount
          }
        }
      }
    }
    return totals
  })

  // ==================== Actions: Navigation ====================

  const goToPreviousMonth = () => {
    if (currentMonth.value === 1) {
      currentMonth.value = 12
      currentYear.value--
    } else {
      currentMonth.value--
    }
  }

  const goToNextMonth = () => {
    if (currentMonth.value === 12) {
      currentMonth.value = 1
      currentYear.value++
    } else {
      currentMonth.value++
    }
  }

  const goToDate = (year: number, month: number) => {
    currentYear.value = year
    currentMonth.value = month
  }

  // ==================== Actions: Tasks (Gantt Mode) ====================

  const addTask = (name: string = '', defaultCount: number = 0) => {
    if (readOnly) return
    const newTask: CalendarTask = {
      id: generateTaskId(),
      name: name.trim() || '',
      defaultCount,
      dateOverrides: {}
    }
    tasks.value.push(newTask)
  }

  const removeTask = (taskId: string) => {
    if (readOnly) return
    tasks.value = tasks.value.filter((t) => t.id !== taskId)
  }

  const updateTaskName = (taskId: string, name: string) => {
    if (readOnly) return
    const task = tasks.value.find((t) => t.id === taskId)
    if (task) {
      task.name = name
    }
  }

  const updateTaskDefaultCount = (taskId: string, defaultCount: number) => {
    if (readOnly) return
    const task = tasks.value.find((t) => t.id === taskId)
    if (task) {
      task.defaultCount = defaultCount
    }
  }

  // ==================== Actions: Date Cell Editing ====================

  const startEditingCell = (date: string, taskId?: string) => {
    if (readOnly) return
    const task = taskId ? tasks.value.find((t) => t.id === taskId) : null
    const existingCount = task?.dateOverrides[date] ?? task?.defaultCount ?? 0
    editingCell.value = { date, taskId: taskId ?? '' }
    editingValue.value = String(existingCount)
  }

  const saveCellEdit = () => {
    if (!editingCell.value || readOnly) return
    const { date, taskId } = editingCell.value
    const count = parseInt(editingValue.value, 10)

    if (taskId) {
      const task = tasks.value.find((t) => t.id === taskId)
      if (task) {
        if (isNaN(count) || count <= 0) {
          delete task.dateOverrides[date]
        } else {
          task.dateOverrides[date] = count
        }
      }
    }

    cancelCellEdit()
  }

  const cancelCellEdit = () => {
    editingCell.value = null
    editingValue.value = ''
  }

  // ==================== Actions: Date Picker Mode ====================

  const selectDate = (date: string) => {
    selectedDate.value = date
  }

  // ==================== Actions: Cell Click (emits to consumer) ====================

  const handleCellClick = (cell: CalendarDateCell, taskId?: string) => {
    if (!cell.inPeriod || readOnly) return
    startEditingCell(cell.date, taskId)
  }

  // ==================== Actions: Data Loading ====================

  const loadTasks = (newTasks: CalendarTask[]) => {
    tasks.value = newTasks
  }

  // ==================== Computed: Selected Date Display ====================

  const selectedDateDisplay = computed(() => {
    if (!selectedDate.value) return '—'
    return selectedDate.value
  })

  // ==================== Return ====================

  return {
    // Config
    mode,
    readOnly,

    // Navigation
    currentYear,
    currentMonth,
    monthLabel,
    goToPreviousMonth,
    goToNextMonth,
    goToDate,

    // Grid data
    calendarCells,
    weekdayHeaders: WEEKDAY_HEADERS,

    // Tasks (gantt mode)
    tasks,
    addTask,
    removeTask,
    updateTaskName,
    updateTaskDefaultCount,
    loadTasks,

    // Daily totals (gantt mode)
    dailyTotals,
    showDailyTotals,

    // Cell editing
    editingCell,
    editingValue,
    startEditingCell,
    saveCellEdit,
    cancelCellEdit,
    handleCellClick,

    // Date picker mode
    selectedDate,
    selectedDateDisplay,
    selectDate,

    // Loading
    isLoading
  }
}
