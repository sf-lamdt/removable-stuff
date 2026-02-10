<script setup lang="ts">
/**
 * Work Schedule Grid Component
 * Displays work tasks (rows) × dates (columns) with worker counts
 */
import { ref, computed, watch } from 'vue'

interface WorkTask {
  id: string
  name: string // 作業名称
}

interface WorkScheduleCell {
  taskId: string
  date: string
  workerCount: number
}

interface Props {
  projectStartDate: string // YYYY-MM-DD
  projectEndDate: string // YYYY-MM-DD
  tasks: WorkTask[]
  schedule: WorkScheduleCell[] // All schedule data
}

interface Emits {
  (e: 'update:task-name', taskId: string, name: string): void
  (e: 'update:worker-count', taskId: string, date: string, count: number): void
  (e: 'add-task'): void
  (e: 'remove-task', taskId: string): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Pagination state
const currentPage = ref(0)
const datesPerPage = 7
const visibleRows = 8

// Generate all dates in project period
const allDates = computed(() => {
  const dates: string[] = []
  if (!props.projectStartDate || !props.projectEndDate) return dates

  const start = new Date(props.projectStartDate)
  const end = new Date(props.projectEndDate)
  const current = new Date(start)

  while (current <= end) {
    dates.push(current.toISOString().split('T')[0]!)
    current.setDate(current.getDate() + 1)
  }

  return dates
})

// Paginated dates
const paginatedDates = computed(() => {
  const startIdx = currentPage.value * datesPerPage
  return allDates.value.slice(startIdx, startIdx + datesPerPage)
})

// Total pages
const totalPages = computed(() => {
  return Math.ceil(allDates.value.length / datesPerPage)
})

// Can navigate
const canGoPrevious = computed(() => currentPage.value > 0)
const canGoNext = computed(() => currentPage.value < totalPages.value - 1)

// Navigation
const previousPage = () => {
  if (canGoPrevious.value) {
    currentPage.value--
  }
}

const nextPage = () => {
  if (canGoNext.value) {
    currentPage.value++
  }
}

// Get day of week (日, 月, 火, etc.)
const getDayOfWeek = (dateString: string): string => {
  const date = new Date(dateString)
  const days = ['日', '月', '火', '水', '木', '金', '土']
  return days[date.getDay()]!
}

// Format date for display (MM/DD)
const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return `${date.getMonth() + 1}/${date.getDate()}`
}

// Get worker count for a specific cell
const getWorkerCount = (taskId: string, date: string): number => {
  const cell = props.schedule.find((s) => s.taskId === taskId && s.date === date)
  return cell?.workerCount || 0
}

// Update worker count
const updateWorkerCount = (taskId: string, date: string, value: string) => {
  const count = parseInt(value) || 0
  if (count >= 0) {
    emit('update:worker-count', taskId, date, count)
  }
}

// Update task name
const updateTaskName = (taskId: string, value: string) => {
  emit('update:task-name', taskId, value)
}

// Watch for project period changes to reset pagination
watch([() => props.projectStartDate, () => props.projectEndDate], () => {
  currentPage.value = 0
})
</script>

<template>
  <v-card elevation="2" class="pa-6">
    <div class="d-flex justify-space-between align-center mb-4">
      <h2 class="text-h6 font-weight-bold">作業日程表</h2>

      <!-- Date Pagination -->
      <div class="d-flex align-center gap-2">
        <v-btn
          icon="mdi-chevron-left"
          variant="text"
          size="small"
          :disabled="!canGoPrevious"
          @click="previousPage"
          title="前ページ"
        ></v-btn>
        <span class="text-body-2"> {{ currentPage + 1 }} / {{ totalPages }} </span>
        <v-btn
          icon="mdi-chevron-right"
          variant="text"
          size="small"
          :disabled="!canGoNext"
          @click="nextPage"
          title="次ページ"
        ></v-btn>
      </div>
    </div>

    <!-- Grid Table -->
    <div class="work-schedule-grid">
      <v-table density="compact" fixed-header height="500px">
        <thead>
          <tr>
            <th class="task-name-column">作業名称</th>
            <th v-for="date in paginatedDates" :key="date" class="date-column text-center">
              <div class="date-header">
                <div class="date-text">{{ formatDate(date) }}</div>
                <div class="day-text">{{ getDayOfWeek(date) }}</div>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="task in tasks.slice(0, visibleRows)" :key="task.id">
            <!-- Task Name Column -->
            <td class="task-name-cell">
              <v-text-field
                :model-value="task.name"
                variant="outlined"
                density="compact"
                hide-details
                placeholder="作業名称を入力"
                @update:model-value="(v) => updateTaskName(task.id, v)"
              ></v-text-field>
            </td>

            <!-- Worker Count Columns -->
            <td
              v-for="date in paginatedDates"
              :key="`${task.id}-${date}`"
              class="worker-count-cell text-center"
            >
              <v-text-field
                :model-value="getWorkerCount(task.id, date)"
                type="number"
                variant="outlined"
                density="compact"
                hide-details
                min="0"
                class="worker-count-input"
                @update:model-value="(v) => updateWorkerCount(task.id, date, v)"
              ></v-text-field>
            </td>
          </tr>

          <!-- Empty rows to maintain 8 visible rows -->
          <tr v-for="i in Math.max(0, visibleRows - tasks.length)" :key="`empty-${i}`">
            <td class="task-name-cell">
              <v-text-field
                variant="outlined"
                density="compact"
                hide-details
                placeholder="作業名称を入力"
                disabled
              ></v-text-field>
            </td>
            <td
              v-for="date in paginatedDates"
              :key="`empty-${i}-${date}`"
              class="worker-count-cell text-center"
            >
              <v-text-field
                type="number"
                variant="outlined"
                density="compact"
                hide-details
                disabled
                class="worker-count-input"
              ></v-text-field>
            </td>
          </tr>
        </tbody>
      </v-table>
    </div>

    <!-- Add Task Button -->
    <div class="mt-4">
      <v-btn
        color="black"
        variant="outlined"
        size="small"
        prepend-icon="mdi-plus"
        @click="emit('add-task')"
        class="text-none"
      >
        作業を追加
      </v-btn>
    </div>
  </v-card>
</template>

<style scoped lang="scss">
@use '@/assets/project/work-schedule-grid.scss';
</style>
