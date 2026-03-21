<script setup lang="ts">
/**
 * P-08-04: Shared Calendar / Schedule Component
 *
 * Reusable calendar grid with Gantt schedule mode (SC-03-03) and date picker mode.
 * Supports click-per-date personnel entry, task management, and visual indicators.
 *
 * ACTs covered:
 * - ACT-01: Month navigation (prev/next)
 * - ACT-02: Click date cell (gantt mode) — click-per-date entry
 * - ACT-03: Task management (add/remove/update tasks)
 * - ACT-04: Date picker mode
 * - ACT-05: Visual indicators (weekend, today, period)
 */

import { computed, ref, nextTick } from 'vue'
import type {
  CalendarConfig,
  CalendarTask,
  CalendarDateCell
} from '../entities/entities'
import {
  CALENDAR_LABELS,
  CALENDAR_DEFAULTS,
  COUNT_BADGE_COLORS
} from '../consts/calendar.constants'
import { useCalendarController } from '../controller/useCalendarController'

// ==================== Props ====================

export interface Props {
  /** Calendar configuration */
  config: CalendarConfig
  /** Tasks (gantt mode only) — can be passed from parent */
  tasks?: CalendarTask[]
}

const props = withDefaults(defineProps<Props>(), {
  tasks: () => []
})

// ==================== Emits ====================

const emit = defineEmits<{
  /** Task added */
  (e: 'task:add', task: CalendarTask): void
  /** Task removed */
  (e: 'task:remove', taskId: string): void
  /** Task updated */
  (e: 'task:update', task: CalendarTask): void
  /** Date cell click */
  (e: 'cell:click', cell: CalendarDateCell, taskId?: string): void
  /** Date selected (datepicker mode) */
  (e: 'date:select', date: string): void
  /** Month change */
  (e: 'month:change', year: number, month: number): void
}>()

// ==================== Controller ====================

const controller = useCalendarController(props.config)

// Load external tasks if provided
if (props.tasks.length > 0) {
  controller.loadTasks(props.tasks)
}

// ==================== Input Ref ====================

const cellInputRef = ref<HTMLInputElement | null>(null)

// Focus input when editing starts
const focusInput = () => {
  nextTick(() => {
    cellInputRef.value?.focus()
    cellInputRef.value?.select()
  })
}

// ==================== Cell Click Handler ====================

const onCellClick = (cell: CalendarDateCell, taskId?: string) => {
  if (!cell.inPeriod || controller.readOnly) return
  controller.handleCellClick(cell, taskId)
  focusInput()
  emit('cell:click', cell, taskId)
}

// ==================== Task Handlers ====================

const onAddTask = () => {
  controller.addTask('', CALENDAR_DEFAULTS.defaultTaskCount)
  const newTask = controller.tasks.value[controller.tasks.value.length - 1]
  if (newTask) {
    emit('task:add', newTask)
  }
}

const onRemoveTask = (taskId: string) => {
  controller.removeTask(taskId)
  emit('task:remove', taskId)
}

// ==================== Cell Edit Handlers ====================

const onInputKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter') {
    controller.saveCellEdit()
  } else if (event.key === 'Escape') {
    controller.cancelCellEdit()
  }
}

const onInputBlur = () => {
  controller.saveCellEdit()
}

// ==================== Navigation Handlers ====================

const onPrevMonth = () => {
  controller.goToPreviousMonth()
  emit('month:change', controller.currentYear.value, controller.currentMonth.value)
}

const onNextMonth = () => {
  controller.goToNextMonth()
  emit('month:change', controller.currentYear.value, controller.currentMonth.value)
}

// ==================== Date Picker Handlers ====================

const onDateSelect = (cell: CalendarDateCell) => {
  if (!cell.inPeriod) return
  controller.selectDate(cell.date)
  emit('date:select', cell.date)
}

// ==================== Computed Helpers ====================

const isEditingCell = (date: string): boolean => {
  return controller.editingCell.value?.date === date
}

const getCellCount = (cell: CalendarDateCell, taskId?: string): number => {
  if (taskId) {
    const task = controller.tasks.value.find((t: CalendarTask) => t.id === taskId)
    if (task) {
      return task.dateOverrides[cell.date] ?? task.defaultCount
    }
    return 0
  }
  return controller.dailyTotals.value[cell.date] ?? 0
}

const getCountBadgeStyle = (count: number): Record<string, string> => {
  const colors = count > 0 ? COUNT_BADGE_COLORS.positive : COUNT_BADGE_COLORS.zero
  return {
    color: colors.color,
    backgroundColor: colors.backgroundColor
  }
}

const getDayClass = (cell: CalendarDateCell): string => {
  const classes: string[] = ['calendar__cell-day']

  if (!cell.inPeriod) {
    classes.push('calendar__cell-day--out-of-period')
  } else if (cell.isWeekend) {
    classes.push(cell.dayOfWeek === 0 ? 'calendar__cell-day--weekend' : 'calendar__cell-day--weekend-sat')
  }

  if (cell.isToday) {
    classes.push('calendar__cell-day--today')
  }

  return classes.join(' ')
}

const getCellClass = (cell: CalendarDateCell): string => {
  const classes: string[] = ['calendar__cell']

  if (!cell.inPeriod) {
    classes.push('calendar__cell--out-of-period')
  } else if (cell.isWeekend) {
    classes.push('calendar__cell--weekend')
  }

  if (isEditingCell(cell.date)) {
    classes.push('calendar__cell--editing')
  }

  return classes.join(' ')
}

// ==================== Daily Totals for Footer ====================

const firstWeekCells = computed(() => controller.calendarCells.value[0] ?? [])

const totalDayCount = (cell: CalendarDateCell): number => {
  return controller.dailyTotals.value[cell.date] ?? 0
}
</script>

<template>
  <div class="calendar-wrapper">

    <!-- ==================== Gantt Mode ==================== -->
    <template v-if="controller.mode === 'gantt'">
      <div class="calendar-container">
        <!-- Calendar Grid Header -->
        <div class="calendar__header">
          <v-btn
            icon="mdi-chevron-left"
            variant="text"
            size="small"
            :disabled="controller.readOnly"
            @click="onPrevMonth"
          />
          <span class="calendar__month-label">{{ controller.monthLabel }}</span>
          <v-btn
            icon="mdi-chevron-right"
            variant="text"
            size="small"
            :disabled="controller.readOnly"
            @click="onNextMonth"
          />
        </div>

        <!-- Weekday Headers -->
        <div class="calendar__weekday-row">
          <div
            v-for="(day, index) in controller.weekdayHeaders"
            :key="index"
            class="calendar__weekday-header"
            :class="{
              'calendar__weekday-header--weekend': index === 0,
              'calendar__weekday-header--weekend-sat': index === 6
            }"
          >
            {{ day }}
          </div>
        </div>

        <!-- Calendar Grid -->
        <div
          v-for="(week, weekIndex) in controller.calendarCells"
          :key="`week-${weekIndex}`"
          class="calendar__grid"
        >
          <div
            v-for="cell in week"
            :key="cell.date"
            :class="getCellClass(cell)"
            @click="onCellClick(cell)"
          >
            <!-- Cell Header: Day Number -->
            <div class="calendar__cell-header">
              <span :class="getDayClass(cell)">{{ cell.day }}</span>
            </div>

            <!-- Cell Body: Count Badge or Inline Input -->
            <div class="calendar__cell-body">
              <!-- Inline Edit Mode -->
              <template v-if="isEditingCell(cell.date)">
                <input
                  ref="cellInputRef"
                  v-model="controller.editingValue.value"
                  type="number"
                  min="0"
                  class="calendar__inline-input"
                  @keydown="onInputKeydown"
                  @blur="onInputBlur"
                  @click.stop
                />
              </template>

              <!-- Count Badge (read mode) -->
              <template v-else>
                <span
                  v-if="cell.inPeriod"
                  class="calendar__count-badge"
                  :style="getCountBadgeStyle(getCellCount(cell))"
                >
                  {{ getCellCount(cell) || '—' }}
                </span>
                <span v-else class="calendar__out-of-period-text">
                  {{ CALENDAR_LABELS.outOfPeriod }}
                </span>
              </template>
            </div>
          </div>
        </div>

        <!-- Daily Total Row -->
        <div v-if="controller.showDailyTotals && firstWeekCells.length > 0" class="calendar__daily-total-row">
          <span class="calendar__daily-total-label">{{ CALENDAR_LABELS.dailyTotal }}</span>
          <div class="calendar__daily-total-values">
            <template v-for="cell in firstWeekCells" :key="`total-${cell.date}`">
              <div class="calendar__daily-total-day" style="min-width: 28px; text-align: center;">
                <span
                  v-if="cell.inPeriod"
                  class="calendar__daily-total-badge"
                  :class="totalDayCount(cell) > 0 ? 'calendar__daily-total-badge--positive' : 'calendar__daily-total-badge--zero'"
                >
                  {{ totalDayCount(cell) || '—' }}
                </span>
              </div>
            </template>
          </div>
        </div>
      </div>

      <!-- Task List (Gantt Mode) -->
      <div v-if="!controller.readOnly" class="calendar__task-list mt-4">
        <div class="d-flex align-center justify-space-between mb-2">
          <span class="text-subtitle-2 font-weight-bold">作業一覧</span>
          <v-btn
            color="primary"
            size="small"
            variant="outlined"
            @click="onAddTask"
          >
            {{ CALENDAR_LABELS.addTask }}
          </v-btn>
        </div>

        <div v-if="controller.tasks.value.length === 0" class="text-body-2 text-medium-emphasis pa-4 text-center">
          {{ CALENDAR_LABELS.noTasks }}
        </div>

        <div v-else>
          <div
            v-for="task in controller.tasks.value"
            :key="task.id"
            class="calendar__task-row"
          >
            <v-text-field
              :model-value="task.name"
              :placeholder="CALENDAR_LABELS.taskNamePlaceholder"
              density="compact"
              hide-details
              class="flex-grow-1"
              :disabled="controller.readOnly"
              @update:model-value="controller.updateTaskName(task.id, $event as string)"
            />
            <v-text-field
              :model-value="task.defaultCount"
              :label="CALENDAR_LABELS.personnelCount"
              type="number"
              min="0"
              density="compact"
              hide-details
              style="width: 80px;"
              :disabled="controller.readOnly"
              @update:model-value="controller.updateTaskDefaultCount(task.id, parseInt($event as string) || 0)"
            />
            <v-btn
              icon="mdi-delete-outline"
              variant="text"
              size="small"
              color="error"
              :disabled="controller.readOnly"
              @click="onRemoveTask(task.id)"
            />
          </div>
        </div>
      </div>
    </template>

    <!-- ==================== Date Picker Mode ==================== -->
    <template v-else-if="controller.mode === 'datepicker'">
      <div class="calendar__datepicker">
        <div class="calendar__datepicker-popup">
          <!-- Header -->
          <div class="calendar__header">
            <v-btn
              icon="mdi-chevron-left"
              variant="text"
              size="small"
              @click="onPrevMonth"
            />
            <span class="calendar__month-label">{{ controller.monthLabel }}</span>
            <v-btn
              icon="mdi-chevron-right"
              variant="text"
              size="small"
              @click="onNextMonth"
            />
          </div>

          <!-- Weekday Headers -->
          <div class="calendar__weekday-row">
            <div
              v-for="(day, index) in controller.weekdayHeaders"
              :key="index"
              class="calendar__weekday-header"
              :class="{
                'calendar__weekday-header--weekend': index === 0,
                'calendar__weekday-header--weekend-sat': index === 6
              }"
            >
              {{ day }}
            </div>
          </div>

          <!-- Calendar Grid -->
          <div
            v-for="(week, weekIndex) in controller.calendarCells"
            :key="`week-${weekIndex}`"
            class="calendar__grid"
          >
            <div
              v-for="cell in week"
              :key="cell.date"
              class="calendar__cell"
              :class="{
                'calendar__cell--out-of-period': !cell.inPeriod,
                'calendar__cell--weekend': cell.isWeekend
              }"
              @click="onDateSelect(cell)"
            >
              <div class="calendar__cell-header">
                <span :class="getDayClass(cell)">{{ cell.day }}</span>
              </div>
              <div class="calendar__cell-body">
                <!-- Selected indicator -->
                <v-icon
                  v-if="cell.date === controller.selectedDate.value && cell.inPeriod"
                  icon="mdi-check-circle"
                  size="16"
                  color="primary"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Selected Date Display -->
        <div class="mt-2 text-body-2 text-medium-emphasis">
          選択日: {{ controller.selectedDateDisplay }}
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/common/calendar';
</style>
