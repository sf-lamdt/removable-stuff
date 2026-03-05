<script setup lang="ts">
/**
 * Calendar View Component - Work List + Gantt Chart Layout
 * SC-03-03: Step 2 - Work Schedule (formerly UI-013)
 * P-08-04: Calendar/Schedule Pattern (formerly PAT-012)
 */
import { ref, computed, onMounted, onUnmounted, nextTick, watch, onUpdated } from 'vue'
import {
  formatDateString,
  parseDateString,
  getDayOfWeekName,
  isWeekend
} from '../../consts/step2.constants'

// WorkTask interface from controller
interface WorkTask {
  id: string
  name: string
  startDate?: string
  endDate?: string
  totalQuantity?: number
  color?: string
}

// WorkScheduleCell interface from controller
interface WorkScheduleCell {
  taskId: string
  date: string
  workerCount: number
}

interface Props {
  projectPeriodText: string
  projectStartDate?: string // YYYY-MM-DD
  projectEndDate?: string // YYYY-MM-DD
  workTasks: WorkTask[]
  workScheduleCells: WorkScheduleCell[]
  readonly?: boolean
}

interface Emits {
  (e: 'update-task-name', taskId: string, name: string): void
  (e: 'update-task-period', taskId: string, startDate: string, endDate: string): void
  (e: 'update-task-total-quantity', taskId: string, totalQuantity: number): void
  (e: 'update-worker-count', taskId: string, date: string, count: number): void
  (e: 'add-task'): void
  (e: 'remove-task', taskId: string): void
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false
})
const emit = defineEmits<Emits>()

// Calendar picker state for task period selection
const showCalendarPicker = ref(false)
const editingTaskId = ref<string | null>(null)
const calendarYear = ref(new Date().getFullYear())
const calendarMonth = ref(new Date().getMonth())
const selectedStartDate = ref<string | null>(null)
const selectedEndDate = ref<string | null>(null)
const isSelectingRange = ref(false)

const DAY_CELL_WIDTH = 60

// Calculate all dates in project period
const projectDates = computed(() => {
  if (!props.projectStartDate || !props.projectEndDate) return []

  const start = parseDateString(props.projectStartDate)
  const end = parseDateString(props.projectEndDate)
  const dates: Array<{
    date: Date
    dateString: string
    dayName: string
    isWeekend: boolean
  }> = []

  let current = new Date(start)
  while (current <= end) {
    dates.push({
      date: new Date(current),
      dateString: formatDateString(current),
      dayName: getDayOfWeekName(current),
      isWeekend: isWeekend(current)
    })
    current.setDate(current.getDate() + 1)
  }

  return dates
})

const ganttContentWidthPx = computed(() => `100%`)

// Calculate 日別合計 (daily total) for each date
const dailyTotals = computed(() => {
  const totals: Record<string, number> = {}

  // Initialize all dates with 0 to ensure all dates are included
  projectDates.value.forEach(({ dateString }) => {
    totals[dateString] = 0
  })

  // Sum worker counts for each date from workScheduleCells
  props.workScheduleCells.forEach((cell) => {
    // Normalize date format to ensure matching (YYYY-MM-DD)
    const normalizedDate = cell.date.trim()
    if (normalizedDate in totals) {
      const currentTotal = totals[normalizedDate] ?? 0
      const workerCount = cell.workerCount ?? 0
      totals[normalizedDate] = currentTotal + workerCount
    }
  })

  return totals
})

// Get month calendar data
const getMonthCalendar = (year: number, month: number) => {
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const startDayOfWeek = firstDay.getDay()
  const daysInMonth = lastDay.getDate()

  const weeks: Array<
    Array<{
      date: Date
      dateString: string
      day: number
      isCurrentMonth: boolean
      isInProjectPeriod: boolean
      isSelected: boolean
      isInRange: boolean
    }>
  > = []

  let currentWeek: (typeof weeks)[0] = []

  // Add days from previous month
  const prevMonthLastDay = new Date(year, month, 0).getDate()
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    const day = prevMonthLastDay - i
    const date = new Date(year, month - 1, day)
    const dateString = formatDateString(date)
    currentWeek.push({
      date,
      dateString,
      day,
      isCurrentMonth: false,
      isInProjectPeriod: isDateInProjectPeriod(dateString),
      isSelected: dateString === selectedStartDate.value || dateString === selectedEndDate.value,
      isInRange: isDateInRange(dateString)
    })
  }

  // Add days from current month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day)
    const dateString = formatDateString(date)

    if (currentWeek.length === 7) {
      weeks.push(currentWeek)
      currentWeek = []
    }

    currentWeek.push({
      date,
      dateString,
      day,
      isCurrentMonth: true,
      isInProjectPeriod: isDateInProjectPeriod(dateString),
      isSelected: dateString === selectedStartDate.value || dateString === selectedEndDate.value,
      isInRange: isDateInRange(dateString)
    })
  }

  // Add days from next month
  while (currentWeek.length < 7) {
    const day = currentWeek.length - startDayOfWeek + 1
    const date = new Date(year, month + 1, day)
    const dateString = formatDateString(date)
    currentWeek.push({
      date,
      dateString,
      day,
      isCurrentMonth: false,
      isInProjectPeriod: isDateInProjectPeriod(dateString),
      isSelected: dateString === selectedStartDate.value || dateString === selectedEndDate.value,
      isInRange: isDateInRange(dateString)
    })
  }

  if (currentWeek.length > 0) {
    weeks.push(currentWeek)
  }

  return weeks
}

const calendarWeeks = computed(() => getMonthCalendar(calendarYear.value, calendarMonth.value))

// Check if date is in project period
const isDateInProjectPeriod = (dateString: string): boolean => {
  if (!props.projectStartDate || !props.projectEndDate) return false
  const date = parseDateString(dateString)
  const start = parseDateString(props.projectStartDate)
  const end = parseDateString(props.projectEndDate)
  return date >= start && date <= end
}

// Check if date is in selected range
const isDateInRange = (dateString: string): boolean => {
  if (!selectedStartDate.value || !selectedEndDate.value) return false
  const date = parseDateString(dateString)
  const start = parseDateString(selectedStartDate.value)
  const end = parseDateString(selectedEndDate.value)
  return date >= start && date <= end
}

// Open calendar picker for task period
const openCalendarPicker = (taskId: string) => {
  editingTaskId.value = taskId

  // Always initialize calendar to the first month of the project period (if available)
  if (props.projectStartDate) {
    const projectStart = parseDateString(props.projectStartDate)
    calendarYear.value = projectStart.getFullYear()
    calendarMonth.value = projectStart.getMonth()
  } else {
    const today = new Date()
    calendarYear.value = today.getFullYear()
    calendarMonth.value = today.getMonth()
  }

  const task = props.workTasks.find((t) => t.id === taskId)
  if (task?.startDate && task?.endDate) {
    selectedStartDate.value = task.startDate
    selectedEndDate.value = task.endDate
  } else {
    selectedStartDate.value = null
    selectedEndDate.value = null
  }
  isSelectingRange.value = false
  showCalendarPicker.value = true
}

// Handle date click in calendar
const handleDateClick = (dateString: string) => {
  if (!isDateInProjectPeriod(dateString)) return

  if (!selectedStartDate.value || isSelectingRange.value) {
    // Start new selection
    selectedStartDate.value = dateString
    selectedEndDate.value = null
    isSelectingRange.value = true
  } else {
    // Complete selection
    if (dateString < selectedStartDate.value) {
      // Swap if end < start
      selectedEndDate.value = selectedStartDate.value
      selectedStartDate.value = dateString
    } else {
      selectedEndDate.value = dateString
    }
    isSelectingRange.value = false
  }
}

// Handle date drag in calendar
const handleDateMouseEnter = (dateString: string) => {
  if (!isSelectingRange.value || !selectedStartDate.value) return
  if (!isDateInProjectPeriod(dateString)) return

  if (dateString < selectedStartDate.value) {
    selectedEndDate.value = selectedStartDate.value
    selectedStartDate.value = dateString
  } else {
    selectedEndDate.value = dateString
  }
}

// Confirm calendar selection
const confirmCalendarSelection = () => {
  if (!editingTaskId.value || !selectedStartDate.value || !selectedEndDate.value) return

  emit('update-task-period', editingTaskId.value, selectedStartDate.value, selectedEndDate.value)
  showCalendarPicker.value = false
  editingTaskId.value = null
  selectedStartDate.value = null
  selectedEndDate.value = null
}

// Cancel calendar selection
const cancelCalendarSelection = () => {
  showCalendarPicker.value = false
  editingTaskId.value = null
  selectedStartDate.value = null
  selectedEndDate.value = null
  isSelectingRange.value = false
}

// Improve range selection reliability: update end date based on hovered cell while selecting
const handleCalendarMouseMove = (event: MouseEvent) => {
  if (!isSelectingRange.value || !selectedStartDate.value) return
  const target = document.elementFromPoint(event.clientX, event.clientY) as HTMLElement | null
  const dayEl = target?.closest?.('.calendar-day') as HTMLElement | null
  const dateString = dayEl?.dataset?.date
  if (!dateString) return
  handleDateMouseEnter(dateString)
}

// Clear calendar selection
const clearCalendarSelection = () => {
  selectedStartDate.value = null
  selectedEndDate.value = null
  isSelectingRange.value = false
}

// Navigate calendar months
const previousMonth = () => {
  if (calendarMonth.value === 0) {
    calendarMonth.value = 11
    calendarYear.value--
  } else {
    calendarMonth.value--
  }
}

const nextMonth = () => {
  if (calendarMonth.value === 11) {
    calendarMonth.value = 0
    calendarYear.value++
  } else {
    calendarMonth.value++
  }
}

// Get task period display text
const getTaskPeriodText = (task: WorkTask): string => {
  if (!task.startDate || !task.endDate) return '期間未設定'
  return `${task.startDate} ～ ${task.endDate}`
}

// Get task bar style for Gantt chart
const getTaskBarStyle = (task: WorkTask) => {
  if (!task.startDate || !task.endDate || projectDates.value.length === 0) {
    return { left: '0px', width: '0px' }
  }

  const startDate = task.startDate
  const endDate = task.endDate
  const startIndex = projectDates.value.findIndex((d) => d.dateString === startDate)
  const endIndex = projectDates.value.findIndex((d) => d.dateString === endDate)

  if (startIndex === -1 || endIndex === -1) {
    return { left: '0px', width: '0px' }
  }

  const leftPx = startIndex * DAY_CELL_WIDTH
  const widthPx = (endIndex - startIndex + 1) * DAY_CELL_WIDTH

  return {
    left: `${leftPx}px`,
    width: `${widthPx}px`
  }
}

// Get default color for task
const getDefaultColor = (index: number): string => {
  const colors = [
    '#2196F3',
    '#4CAF50',
    '#FF9800',
    '#9C27B0',
    '#F44336',
    '#009688',
    '#E91E63',
    '#795548'
  ]
  return colors[index % colors.length] || '#2196F3'
}

// Get current worker count for a task and date
const getWorkerCount = (taskId: string, date: string): number => {
  const cell = props.workScheduleCells.find(
    (c) => c.taskId === taskId && c.date.trim() === date.trim()
  )
  return cell?.workerCount || 0
}

// Get total assigned workers for a task (sum of all workerCount from workScheduleCells)
const getTotalAssignedWorkers = (taskId: string): number => {
  return props.workScheduleCells
    .filter((c) => c.taskId === taskId)
    .reduce((sum, cell) => sum + (cell.workerCount || 0), 0)
}

// Check if date is within task period
const isDateInTaskPeriod = (taskId: string, date: string): boolean => {
  const task = props.workTasks.find((t) => t.id === taskId)
  if (!task || !task.startDate || !task.endDate) return false

  const dateObj = parseDateString(date)
  const startDate = parseDateString(task.startDate)
  const endDate = parseDateString(task.endDate)

  return dateObj >= startDate && dateObj <= endDate
}

// Handle grid cell mousedown
const handleGridCellMouseDown = (event: MouseEvent, taskId: string, date: string) => {
  if (props.readonly) return
  // Only allow if date is within task period
  if (!isDateInTaskPeriod(taskId, date)) return

  event.preventDefault()
  isMouseDown.value = true
  dragStartTime.value = Date.now()
  dragStartPosition.value = { x: event.clientX, y: event.clientY }
  dragStartCell.value = { taskId, date }
  dragEndCell.value = { taskId, date }
  isDragging.value = false

  // Add global mouse event listeners
  document.addEventListener('mousemove', handleGridCellMouseMove)
  document.addEventListener('mouseup', handleGridCellMouseUp)
}

// Handle grid cell mousemove
const handleGridCellMouseMove = (event: MouseEvent) => {
  if (!isMouseDown.value || !dragStartCell.value) return

  const timeDiff = Date.now() - dragStartTime.value
  const positionDiff = dragStartPosition.value
    ? Math.sqrt(
        Math.pow(event.clientX - dragStartPosition.value.x, 2) +
          Math.pow(event.clientY - dragStartPosition.value.y, 2)
      )
    : 0

  // Determine if this is a drag (not just a click)
  if (timeDiff > DRAG_THRESHOLD_MS || positionDiff > DRAG_THRESHOLD_PX) {
    isDragging.value = true
  }

  // Find the cell under the mouse
  const target = document.elementFromPoint(event.clientX, event.clientY) as HTMLElement | null
  const gridCell = target?.closest('.gantt-grid-cell') as HTMLElement | null

  if (gridCell && dragStartCell.value) {
    const taskId = gridCell.dataset.taskId
    const date = gridCell.dataset.date

    // Only allow if same task and date is within task period
    if (
      taskId &&
      date &&
      taskId === dragStartCell.value.taskId &&
      isDateInTaskPeriod(taskId, date)
    ) {
      dragEndCell.value = { taskId, date }
    }
  }
}

// Handle grid cell mouseup
const handleGridCellMouseUp = () => {
  if (!isMouseDown.value) return

  // Remove global event listeners
  document.removeEventListener('mousemove', handleGridCellMouseMove)
  document.removeEventListener('mouseup', handleGridCellMouseUp)

  if (!dragStartCell.value) {
    isMouseDown.value = false
    return
  }

  const taskId = dragStartCell.value.taskId
  const newDates: string[] = []

  // If it was a click (not a drag), select single day
  if (!isDragging.value) {
    const date = dragStartCell.value.date
    if (isDateInTaskPeriod(taskId, date)) {
      newDates.push(date)
    }
  } else {
    // It was a drag - get all dates in range
    if (dragEndCell.value && taskId === dragEndCell.value.taskId) {
      const startDate = dragStartCell.value.date
      const endDate = dragEndCell.value.date

      // Get date range
      const startIndex = projectDates.value.findIndex((d) => d.dateString === startDate)
      const endIndex = projectDates.value.findIndex((d) => d.dateString === endDate)

      if (startIndex !== -1 && endIndex !== -1) {
        const minIndex = Math.min(startIndex, endIndex)
        const maxIndex = Math.max(startIndex, endIndex)

        // Collect all dates in range that are within task period
        for (let i = minIndex; i <= maxIndex; i++) {
          const date = projectDates.value[i]
          if (date && isDateInTaskPeriod(taskId, date.dateString)) {
            newDates.push(date.dateString)
          }
        }
      }
    }
  }

  // If we have selected dates, add to groups
  if (newDates.length > 0 && newDates[0]) {
    selectedTaskId.value = taskId

    // If dialog is already open for this task, add new group
    if (showWorkerCountDialog.value && selectedTaskId.value === taskId) {
      // Add new group to existing groups
      selectedDateGroups.value.push(newDates)
      // Merge adjacent groups
      selectedDateGroups.value = mergeAdjacentGroups(selectedDateGroups.value)
    } else {
      // Start new selection
      selectedDateGroups.value = [newDates]
      const task = props.workTasks.find((t) => t.id === taskId)
      // Pre-fill with current worker count if all dates have same count, otherwise use totalQuantity
      const firstDate = newDates[0]
      const firstDateCount = getWorkerCount(taskId, firstDate)
      const allSameCount = newDates.every((d) => getWorkerCount(taskId, d) === firstDateCount)
      workerCountInput.value = allSameCount
        ? firstDateCount || task?.totalQuantity || 1
        : task?.totalQuantity || 1
      workerCountError.value = ''
    }

    showWorkerCountDialog.value = true
  }

  // Reset drag state
  isMouseDown.value = false
  isDragging.value = false
  dragStartCell.value = null
  dragEndCell.value = null
  dragStartPosition.value = null
}

// Handle confirm worker count dialog
const confirmWorkerCount = () => {
  workerCountError.value = ''

  // Validate input
  if (workerCountInput.value < 0) {
    workerCountError.value = '人数は0以上である必要があります'
    return
  }

  if (!selectedTaskId.value || selectedDateGroups.value.length === 0) {
    return
  }

  // Apply worker count to all selected dates in all groups
  selectedDateGroups.value.forEach((group) => {
    group.forEach((date) => {
      emit('update-worker-count', selectedTaskId.value!, date, workerCountInput.value)
    })
  })

  // Close dialog
  closeWorkerCountDialog()
}

// Handle cancel worker count dialog
const closeWorkerCountDialog = () => {
  showWorkerCountDialog.value = false
  selectedTaskId.value = null
  selectedDateGroups.value = []
  workerCountInput.value = 1
  workerCountError.value = ''
}

// Remove a date group
const removeDateGroup = (groupIndex: number) => {
  selectedDateGroups.value.splice(groupIndex, 1)
  if (selectedDateGroups.value.length === 0) {
    closeWorkerCountDialog()
  }
}

// Get all selected dates from all groups
const getAllSelectedDates = computed(() => {
  return selectedDateGroups.value.flat()
})

// Format date group for display
const formatDateGroup = (dates: string[]): string => {
  if (dates.length === 0) return ''
  if (dates.length === 1) return dates[0] || ''

  const allDates = [...projectDates.value].map((d) => d.dateString)
  const sorted = [...dates].sort((a, b) => allDates.indexOf(a) - allDates.indexOf(b))
  const start = sorted[0]
  const end = sorted[sorted.length - 1]

  if (!start || !end) return dates.join(', ')

  if (sorted.length === 2) {
    return `${start}, ${end}`
  }
  return `${start} ～ ${end} (${sorted.length}日)`
}

// Check if a cell is in the drag selection range
const isCellInDragRange = (taskId: string, date: string): boolean => {
  if (!dragStartCell.value || !dragEndCell.value || !isDragging.value) return false
  if (taskId !== dragStartCell.value.taskId) return false
  // Only highlight if date is within task period
  if (!isDateInTaskPeriod(taskId, date)) return false

  const startDate = dragStartCell.value.date
  const endDate = dragEndCell.value.date

  const startIndex = projectDates.value.findIndex((d) => d.dateString === startDate)
  const endIndex = projectDates.value.findIndex((d) => d.dateString === endDate)

  if (startIndex === -1 || endIndex === -1) return false

  const minIndex = Math.min(startIndex, endIndex)
  const maxIndex = Math.max(startIndex, endIndex)
  const currentIndex = projectDates.value.findIndex((d) => d.dateString === date)

  return currentIndex >= minIndex && currentIndex <= maxIndex
}

// Refs for scroll sync
const ganttChartPanelRef = ref<HTMLElement | null>(null)
const ganttContentWrapperRef = ref<HTMLElement | null>(null)
const ganttSummaryRowRef = ref<HTMLElement | null>(null)
const taskListContentRef = ref<HTMLElement | null>(null)
const ganttBodyRef = ref<HTMLElement | null>(null)

// Drag state for gantt-grid-cell selection
const isDragging = ref(false)
const dragStartCell = ref<{ taskId: string; date: string } | null>(null)
const dragEndCell = ref<{ taskId: string; date: string } | null>(null)
const isMouseDown = ref(false)
const dragStartTime = ref<number>(0)
const DRAG_THRESHOLD_MS = 100 // Time threshold to distinguish click vs drag
const DRAG_THRESHOLD_PX = 5 // Pixel threshold to distinguish click vs drag
const dragStartPosition = ref<{ x: number; y: number } | null>(null)

// Dialog state for worker count input
const showWorkerCountDialog = ref(false)
const selectedTaskId = ref<string | null>(null)
// Multiple date groups: each group is an array of consecutive dates
const selectedDateGroups = ref<string[][]>([])
const workerCountInput = ref<number>(1)
const workerCountError = ref<string>('')

// Check if two date ranges are adjacent (no gap between them)
const areDateRangesAdjacent = (dates1: string[], dates2: string[]): boolean => {
  if (dates1.length === 0 || dates2.length === 0) return false

  const allDates = [...projectDates.value].map((d) => d.dateString)
  const sorted1 = [...dates1].sort((a, b) => {
    const idxA = allDates.indexOf(a)
    const idxB = allDates.indexOf(b)
    return idxA - idxB
  })
  const sorted2 = [...dates2].sort((a, b) => {
    const idxA = allDates.indexOf(a)
    const idxB = allDates.indexOf(b)
    return idxA - idxB
  })

  const lastDate1 = sorted1[sorted1.length - 1]
  const firstDate2 = sorted2[0]
  if (!lastDate1 || !firstDate2) return false

  const lastDate2 = sorted2[sorted2.length - 1]
  const firstDate1 = sorted1[0]
  if (!lastDate2 || !firstDate1) return false

  const lastIdx1 = allDates.indexOf(lastDate1)
  const firstIdx2 = allDates.indexOf(firstDate2)
  const lastIdx2 = allDates.indexOf(lastDate2)
  const firstIdx1 = allDates.indexOf(firstDate1)

  if (lastIdx1 === -1 || firstIdx2 === -1 || lastIdx2 === -1 || firstIdx1 === -1) return false

  // Check if ranges are adjacent (no gap)
  return (
    firstIdx2 === lastIdx1 + 1 || // dates2 starts right after dates1
    firstIdx1 === lastIdx2 + 1 // dates1 starts right after dates2
  )
}

// Merge date groups that are adjacent
const mergeAdjacentGroups = (groups: string[][]): string[][] => {
  if (groups.length <= 1) return groups

  const merged: string[][] = []
  const allDates = [...projectDates.value].map((d) => d.dateString)
  const sortedGroups = [...groups].sort((a, b) => {
    const aMin = Math.min(...a.map((d) => allDates.indexOf(d)).filter((idx) => idx !== -1))
    const bMin = Math.min(...b.map((d) => allDates.indexOf(d)).filter((idx) => idx !== -1))
    return aMin - bMin
  })

  if (sortedGroups.length === 0) return merged

  let currentGroup = [...sortedGroups[0]!]

  for (let i = 1; i < sortedGroups.length; i++) {
    const nextGroup = sortedGroups[i]
    if (!nextGroup) continue

    if (areDateRangesAdjacent(currentGroup, nextGroup)) {
      // Merge adjacent groups
      currentGroup = [...new Set([...currentGroup, ...nextGroup])].sort((a, b) => {
        return allDates.indexOf(a) - allDates.indexOf(b)
      })
    } else {
      // Not adjacent, save current group and start new one
      merged.push(currentGroup)
      currentGroup = [...nextGroup]
    }
  }

  merged.push(currentGroup)
  return merged
}

// Sync task item height with gantt task row
const syncTaskHeights = () => {
  // Find first task-item to get its height
  const firstTaskItem = document.querySelector('.task-item') as HTMLElement
  if (firstTaskItem) {
    const taskItemHeight = firstTaskItem.offsetHeight
    // Apply to all gantt-task-rows
    const ganttTaskRows = document.querySelectorAll('.gantt-task-row') as NodeListOf<HTMLElement>
    ganttTaskRows.forEach((row) => {
      row.style.minHeight = `${taskItemHeight}px`
      row.style.height = `${taskItemHeight}px`
    })

    // Also ensure gantt-task-bar-container has same height as gantt-task-row
    const ganttTaskBarContainers = document.querySelectorAll(
      '.gantt-task-bar-container'
    ) as NodeListOf<HTMLElement>
    ganttTaskBarContainers.forEach((container) => {
      container.style.height = `${taskItemHeight}px`
      container.style.minHeight = `${taskItemHeight}px`
    })
  }
}

// Sync gantt-body height with task-list-content
const syncGanttBodyHeight = () => {
  if (taskListContentRef.value && ganttBodyRef.value) {
    const taskListVisibleHeight = taskListContentRef.value.clientHeight

    ganttBodyRef.value.style.maxHeight = `${taskListVisibleHeight}px`
    ganttBodyRef.value.style.height = 'auto'
    //toDo sửa lại logic
    ganttBodyRef.value.style.minHeight = `${147 * props.workTasks?.length}px`
  }
}

// Flag to prevent infinite loop during scroll sync
let isSyncingTaskListScroll = false

// Sync scroll between task-list-content and gantt-body (vertical scroll)
const handleTaskListScroll = () => {
  if (isSyncingTaskListScroll) return
  if (!taskListContentRef.value || !ganttBodyRef.value) return

  isSyncingTaskListScroll = true
  const scrollTop = taskListContentRef.value.scrollTop

  // Only update if different to avoid infinite loop
  if (ganttBodyRef.value.scrollTop !== scrollTop) {
    ganttBodyRef.value.scrollTop = scrollTop
  }

  // Reset flag after a short delay
  setTimeout(() => {
    isSyncingTaskListScroll = false
  }, 10)
}

// Setup scroll sync between task-list-content and gantt-body
let taskListScrollListenerAttached = false
const setupTaskListScrollSync = () => {
  if (!taskListContentRef.value || !ganttBodyRef.value) {
    return false
  }

  // Remove existing listener if any
  if (taskListScrollListenerAttached && taskListContentRef.value) {
    taskListContentRef.value.removeEventListener('scroll', handleTaskListScroll)
    taskListScrollListenerAttached = false
  }

  // Add new listener
  taskListContentRef.value.addEventListener('scroll', handleTaskListScroll, {
    passive: true
  })
  taskListScrollListenerAttached = true
  return true
}

// Sync scroll between gantt-chart-panel and gantt-summary-row
const handleGanttChartScroll = (event?: Event) => {
  if (!ganttSummaryRowRef.value) return

  // Get scrollLeft from the scrolling element
  let scrollLeft = 0
  if (event?.target) {
    scrollLeft = (event.target as HTMLElement).scrollLeft
  } else if (ganttChartPanelRef.value) {
    scrollLeft = ganttChartPanelRef.value.scrollLeft
  }

  // Only update if different to avoid infinite loop
  if (ganttSummaryRowRef.value.scrollLeft !== scrollLeft) {
    ganttSummaryRowRef.value.scrollLeft = scrollLeft
  }
}

// Setup scroll sync when refs are ready
const setupScrollSync = () => {
  // gantt-chart-panel has overflow-x: auto, so it's the scroll container
  if (ganttChartPanelRef.value && ganttSummaryRowRef.value) {
    ganttChartPanelRef.value.addEventListener('scroll', handleGanttChartScroll, {
      passive: true
    })
    return true
  }
  return false
}

// Watch for refs to be set
watch([ganttChartPanelRef, ganttSummaryRowRef], () => {
  if (ganttChartPanelRef.value && ganttSummaryRowRef.value) {
    setupScrollSync()
  }
})

// Watch for task-list-content and gantt-body refs to be set
watch(
  [taskListContentRef, ganttBodyRef],
  () => {
    if (taskListContentRef.value && ganttBodyRef.value) {
      nextTick(() => {
        setupTaskListScrollSync()
        syncGanttBodyHeight()
      })
    }
  },
  { immediate: true }
)

onMounted(async () => {
  // Wait for DOM to be ready and refs to be set
  await nextTick()
  setTimeout(() => {
    if (!setupScrollSync()) {
      // Retry after a bit more time if refs aren't ready
      setTimeout(setupScrollSync, 200)
    }
    // Sync task heights
    syncTaskHeights()
    // Sync gantt-body height with task-list-content
    syncGanttBodyHeight()
    // Setup task list scroll sync
    if (!setupTaskListScrollSync()) {
      // Retry after a bit more time if refs aren't ready
      setTimeout(() => {
        setupTaskListScrollSync()
        syncGanttBodyHeight()
      }, 200)
    }
  }, 100)

  // Also try after a longer delay to ensure everything is ready
  setTimeout(() => {
    if (taskListContentRef.value && ganttBodyRef.value) {
      setupTaskListScrollSync()
      syncGanttBodyHeight()
    }
  }, 500)
})

onUpdated(() => {
  // Sync heights when tasks change
  syncTaskHeights()
  // Sync gantt-body height with task-list-content
  syncGanttBodyHeight()
})

// Watch workTasks to sync heights when tasks are added/removed
watch(
  () => props.workTasks.length,
  () => {
    nextTick(() => {
      syncTaskHeights()
      syncGanttBodyHeight()
    })
  }
)

onUnmounted(() => {
  if (ganttChartPanelRef.value) {
    ganttChartPanelRef.value.removeEventListener('scroll', handleGanttChartScroll)
  }
  if (ganttContentWrapperRef.value) {
    ganttContentWrapperRef.value.removeEventListener('scroll', handleGanttChartScroll)
  }
  if (taskListContentRef.value) {
    taskListContentRef.value.removeEventListener('scroll', handleTaskListScroll)
  }
  // Clean up drag event listeners
  document.removeEventListener('mousemove', handleGridCellMouseMove)
  document.removeEventListener('mouseup', handleGridCellMouseUp)
})
</script>

<template>
  <div class="work-schedule-container">
    <v-card elevation="2">
      <v-card-title class="bg-info text-white d-flex justify-space-between align-center">
        <div class="d-flex align-center flex-shrink-0">
          <v-icon start>mdi-calendar-clock</v-icon>
          <span>作業日程</span>
        </div>
        <div class="text-body-2 project-period-text">
          {{ projectPeriodText }}
        </div>
      </v-card-title>

      <v-card-text class="pa-0">
        <div class="work-schedule-layout">
          <!-- Left: Task List -->
          <div class="task-list-panel">
            <div class="task-list-header">
              <span class="font-weight-bold">作業</span>
              <v-btn
                icon="mdi-plus"
                size="small"
                variant="text"
                color="primary"
                @click="emit('add-task')"
                title="作業を追加"
              ></v-btn>
            </div>

            <div class="task-list-content" ref="taskListContentRef">
              <div v-for="task in workTasks" :key="task.id" class="task-item">
                <div class="task-name-row">
                  <v-text-field
                    :model-value="task.name"
                    variant="outlined"
                    density="compact"
                    hide-details
                    placeholder="作業名称"
                    @update:model-value="emit('update-task-name', task.id, $event)"
                    class="task-name-input"
                  ></v-text-field>
                  <v-btn
                    icon="mdi-delete"
                    size="small"
                    variant="text"
                    color="error"
                    @click="emit('remove-task', task.id)"
                    title="削除"
                  ></v-btn>
                </div>

                <div class="task-period-row">
                  <v-btn
                    variant="outlined"
                    density="compact"
                    size="small"
                    @click="openCalendarPicker(task.id)"
                    class="task-period-btn"
                  >
                    {{ getTaskPeriodText(task) }}
                  </v-btn>
                </div>

                <!-- <div class="task-quantity-row">
                  <v-text-field
                    :model-value="task.totalQuantity || 0"
                    type="number"
                    variant="outlined"
                    density="compact"
                    hide-details
                    suffix="名"
                    min="0"
                    @update:model-value="
                      emit('update-task-total-quantity', task.id, Number($event))
                    "
                    class="task-quantity-input"
                  ></v-text-field>
                </div> -->
              </div>

              <div v-if="workTasks.length === 0" class="empty-state">
                <v-icon size="48" color="grey-lighten-1">mdi-clipboard-text-outline</v-icon>
                <p class="text-grey">作業を追加してください</p>
              </div>
            </div>
          </div>

          <!-- Right: Gantt Chart -->
          <div class="gantt-chart-panel" ref="ganttChartPanelRef">
            <div class="gantt-header">
              <div class="gantt-month-header" :style="{ width: ganttContentWidthPx }">
                <div
                  v-for="date in projectDates"
                  :key="date.dateString"
                  class="gantt-day-header"
                  :class="{ weekend: date.isWeekend }"
                >
                  <div class="day-number">{{ date.date.getDate() }}</div>
                  <div class="day-name">{{ date.dayName }}</div>
                </div>
              </div>
            </div>

            <div class="gantt-content-wrapper">
              <div class="gantt-body">
                <!-- Task Rows -->
                <div v-for="(task, taskIndex) in workTasks" :key="task.id" class="gantt-task-row">
                  <div class="gantt-task-bar-container">
                    <!-- Grid cells for each day (background) -->
                    <div class="gantt-grid-row">
                      <div
                        v-for="date in projectDates"
                        :key="`grid-${task.id}-${date.dateString}`"
                        class="gantt-grid-cell"
                        :class="{
                          weekend: date.isWeekend,
                          'in-drag-range': isCellInDragRange(task.id, date.dateString),
                          'has-workers': getWorkerCount(task.id, date.dateString) > 0,
                          'in-task-period': isDateInTaskPeriod(task.id, date.dateString),
                          'out-of-period': !isDateInTaskPeriod(task.id, date.dateString)
                        }"
                        :data-task-id="task.id"
                        :data-date="date.dateString"
                        :title="`${date.dateString}: ${getWorkerCount(task.id, date.dateString)}名`"
                        @mousedown="handleGridCellMouseDown($event, task.id, date.dateString)"
                      >
                        <span
                          v-if="getWorkerCount(task.id, date.dateString) > 0"
                          class="worker-count-badge"
                        >
                          {{ getWorkerCount(task.id, date.dateString) }}
                        </span>
                      </div>
                    </div>
                    <div
                      v-if="task.startDate && task.endDate"
                      class="gantt-task-bar"
                      :style="{
                        ...getTaskBarStyle(task),
                        backgroundColor: task.color || getDefaultColor(taskIndex)
                      }"
                    >
                      <span class="gantt-bar-text">
                        {{ task.name }} ({{ getTotalAssignedWorkers(task.id) }}名)
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Empty state if no tasks -->
                <div v-if="workTasks.length === 0" class="gantt-empty-state">
                  <div class="text-center pa-8 text-grey">
                    <v-icon size="48" color="grey-lighten-1">mdi-chart-timeline-variant</v-icon>
                    <p class="mt-4">作業を追加してガントチャートを表示してください</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- 日別合計 Row - Moved outside gantt-content-wrapper to bottom -->
          </div>
        </div>

        <!-- 日別合計 Row - Aligned with work-schedule-layout -->
        <div class="work-schedule-layout summary-layout">
          <div class="task-list-panel summary-label-panel">
            <div class="summary-label-left">【日別合計】</div>
          </div>
          <div class="gantt-summary-row" ref="ganttSummaryRowRef">
            <div class="gantt-summary-cells" :style="{ width: ganttContentWidthPx }">
              <div
                v-for="date in projectDates"
                :key="`summary-${date.dateString}`"
                class="gantt-summary-cell"
                :class="{ weekend: date.isWeekend }"
                :data-date="date.dateString"
              >
                {{ dailyTotals[date.dateString] ?? 0 }}
              </div>
            </div>
          </div>
        </div>
      </v-card-text>
    </v-card>

    <!-- Worker Count Input Dialog -->
    <v-dialog v-model="showWorkerCountDialog" max-width="400px" persistent>
      <v-card>
        <v-card-title class="bg-primary text-white d-flex justify-space-between align-center">
          <div>
            <v-icon start>mdi-account-multiple</v-icon>
            作業者数入力
          </div>
          <v-btn
            icon="mdi-close"
            variant="text"
            size="small"
            @click="closeWorkerCountDialog"
          ></v-btn>
        </v-card-title>

        <v-card-text class="pa-4">
          <div class="mb-4">
            <div class="text-body-2 text-grey mb-2">
              選択された日数: {{ getAllSelectedDates.length }}日
              <span v-if="selectedDateGroups.length > 1" class="ml-2">
                ({{ selectedDateGroups.length }}グループ)
              </span>
            </div>

            <!-- Display date groups -->
            <div v-if="selectedDateGroups.length > 0" class="mb-3">
              <div
                v-for="(group, groupIndex) in selectedDateGroups"
                :key="groupIndex"
                class="d-flex align-center justify-space-between mb-2 pa-2 bg-grey-lighten-4 rounded"
              >
                <div class="text-body-2">
                  <v-icon size="small" color="primary" class="mr-1">mdi-calendar-range</v-icon>
                  <strong>グループ {{ groupIndex + 1 }}:</strong>
                  {{ formatDateGroup(group) }}
                </div>
                <v-btn
                  icon="mdi-close"
                  size="small"
                  variant="text"
                  color="error"
                  @click="removeDateGroup(groupIndex)"
                  title="このグループを削除"
                ></v-btn>
              </div>
            </div>

            <v-alert
              v-if="selectedDateGroups.length > 1"
              type="info"
              variant="tonal"
              density="compact"
              class="mb-3"
            >
              <v-icon start size="small">mdi-information</v-icon>
              複数のグループが選択されています。同じ作業者数をすべてのグループに適用します。
            </v-alert>
          </div>

          <v-text-field
            v-model.number="workerCountInput"
            type="number"
            label="作業者数"
            variant="outlined"
            density="comfortable"
            min="0"
            suffix="名"
            :error-messages="workerCountError"
            :error="!!workerCountError"
            @keyup.enter="confirmWorkerCount"
            autofocus
          ></v-text-field>
        </v-card-text>

        <v-card-actions class="pa-4">
          <v-spacer></v-spacer>
          <v-btn variant="text" @click="closeWorkerCountDialog" class="text-none">
            キャンセル
          </v-btn>
          <v-btn color="primary" variant="elevated" @click="confirmWorkerCount" class="text-none">
            確定
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Calendar Picker Dialog for Task Period -->
    <v-dialog v-model="showCalendarPicker" max-width="420px" persistent>
      <v-card>
        <v-card-title class="bg-primary text-white d-flex justify-space-between align-center">
          <div>
            <v-icon start>mdi-calendar-range</v-icon>
            作業期間選択
          </div>
          <v-btn
            icon="mdi-close"
            variant="text"
            size="small"
            @click="cancelCalendarSelection"
          ></v-btn>
        </v-card-title>

        <v-card-text class="pa-4">
          <div class="d-flex justify-space-between align-center mb-4">
            <v-btn icon="mdi-chevron-left" variant="text" @click="previousMonth"></v-btn>
            <div class="text-h6">{{ calendarYear }}年{{ calendarMonth + 1 }}月</div>
            <v-btn icon="mdi-chevron-right" variant="text" @click="nextMonth"></v-btn>
          </div>

          <div class="calendar-grid">
            <div class="calendar-weekdays">
              <div
                v-for="day in ['日', '月', '火', '水', '木', '金', '土']"
                :key="day"
                class="weekday"
              >
                {{ day }}
              </div>
            </div>

            <div
              v-for="(week, weekIndex) in calendarWeeks"
              :key="weekIndex"
              class="calendar-week"
              @mousemove="handleCalendarMouseMove"
            >
              <div
                v-for="day in week"
                :key="day.dateString"
                class="calendar-day"
                :data-date="day.dateString"
                :class="{
                  'current-month': day.isCurrentMonth,
                  'in-project-period': day.isInProjectPeriod,
                  selected: day.isSelected,
                  'in-range': day.isInRange,
                  weekend: day.date.getDay() === 0 || day.date.getDay() === 6
                }"
                @mousedown.prevent
                @click="handleDateClick(day.dateString)"
                @mouseenter="handleDateMouseEnter(day.dateString)"
              >
                {{ day.day }}
              </div>
            </div>
          </div>

          <div
            v-if="selectedStartDate || selectedEndDate"
            class="mt-4 pa-3 bg-grey-lighten-4 rounded"
          >
            <div class="text-body-2 font-weight-bold mb-1">選択:</div>
            <div class="text-body-1">
              {{ selectedStartDate || '開始日を選択' }} ～ {{ selectedEndDate || '終了日を選択' }}
            </div>
          </div>
        </v-card-text>

        <v-card-actions class="pa-4">
          <v-btn
            variant="text"
            @click="clearCalendarSelection"
            :disabled="!selectedStartDate && !selectedEndDate"
          >
            クリア
          </v-btn>
          <v-spacer></v-spacer>
          <v-btn variant="text" @click="cancelCalendarSelection"> キャンセル </v-btn>
          <v-btn
            color="primary"
            variant="elevated"
            @click="confirmCalendarSelection"
            :disabled="!selectedStartDate || !selectedEndDate"
          >
            確定
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/calendar-view.scss';
</style>
