/**
 * UI-013: Step 2 - Work Schedule
 * Pinia controller - Simplified version for grid-based schedule
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { WorkScheduleData } from '../entities/entities'
import { STEP2_INDICATORS, formatDateString } from '../consts/step2.constants'
import { getVisitedSteps, markStepAsVisited } from '../../helpers/visited-steps'

// Work Task interface for grid
interface WorkTask {
  id: string
  name: string
  startDate?: string // YYYY-MM-DD
  endDate?: string // YYYY-MM-DD
  totalQuantity?: number // Total workers for this task
  color?: string // Color for gantt chart
}

// Work Schedule Cell interface for grid
interface WorkScheduleCell {
  taskId: string
  date: string
  workerCount: number
}

interface Step2Controller {
  // State
  scheduleData: Ref<WorkScheduleData>
  workTasks: Ref<WorkTask[]>
  workScheduleCells: Ref<WorkScheduleCell[]>
  isLoading: Ref<boolean>
  isSaving: Ref<boolean>
  errors: Ref<Record<string, string>>
  isDirty: Ref<boolean>
  showCancelDialog: Ref<boolean>

  // Computed
  stepIndicators: Ref<any[]>
  isValid: Ref<boolean>
  canProceedToNext: Ref<boolean>

  // Actions
  initialize: (projectCode: string) => Promise<void>
  handleCheck: () => void
  handleClear: () => void
  handleSaveDraft: () => Promise<void>
  handleHandoff: () => Promise<void>
  handleNext: () => void
  handleBack: () => void
  handleSaveDraftAndNavigate: () => Promise<void>
  handleDiscardAndNavigate: () => void
  confirmCancel: () => void
  cancelCancelAction: () => void
  updateTaskName: (taskId: string, name: string) => void
  updateTaskPeriod: (taskId: string, startDate: string, endDate: string) => void
  updateTaskTotalQuantity: (taskId: string, totalQuantity: number) => void
  updateWorkerCount: (taskId: string, date: string, count: number) => void
  addTask: () => void
  removeTask: (taskId: string) => void
  getDailyTotal: (date: string) => number // Calculate 日別合計 for a date
}

interface Step2ControllerDeps {
  // For future repository injection
}

const createStep2ControllerStore = (deps: Step2ControllerDeps = {}) =>
  defineStore('step2Controller', (): Step2Controller => {
    const router = useRouter()
    const route = useRoute()

    // State
    const scheduleData = ref<WorkScheduleData>({
      projectCode: '',
      projectPeriod: {
        startDate: '',
        endDate: ''
      },
      salesGroup: '',
      salesPerson: '',
      constructionManager: '',
      schedule: new Map<string, number>(),
      totalDays: 0,
      totalPersonnel: 0
    })

    const workTasks = ref<WorkTask[]>([
      {
        id: '1',
        name: '準備作業',
        startDate: '2025-12-01',
        endDate: '2025-12-05',
        totalQuantity: 15,
        color: '#2196F3'
      },
      {
        id: '2',
        name: '配線工事',
        startDate: '2025-12-06',
        endDate: '2025-12-10',
        totalQuantity: 8,
        color: '#4CAF50'
      },
      {
        id: '3',
        name: '検査作業',
        startDate: '2025-12-11',
        endDate: '2025-12-15',
        totalQuantity: 3,
        color: '#FF9800'
      }
    ])

    const workScheduleCells = ref<WorkScheduleCell[]>([])

    const isLoading = ref(false)
    const isSaving = ref(false)
    const errors = ref<Record<string, string>>({})
    const isDirty = ref(false)
    const showCancelDialog = ref(false)

    // Computed
    const stepIndicators = computed(() => {
      const indicators = [...STEP2_INDICATORS]
      const projectCode = route.query.projectCode as string | undefined
      const currentStep = 2

      // Get visited steps for this project
      const visitedSteps = projectCode ? getVisitedSteps(projectCode) : []

      if (projectCode) {
        indicators.forEach((indicator, index) => {
          const isVisited = visitedSteps.includes(indicator.step)
          const shouldBeAccessible =
            indicator.isCompleted || indicator.step <= currentStep || isVisited
          if (shouldBeAccessible) {
            indicators[index] = {
              ...indicator,
              isAccessible: true
            }
          }
        })
      }

      return indicators
    })

    const isValid = computed(() => {
      // At least one task must have a name
      const hasValidTask = workTasks.value.some((task) => task.name.trim() !== '')
      // For development: always return true if no tasks are filled (using mock data in CalendarView)
      // In production, this should check actual work data
      return hasValidTask || workTasks.value.every((task) => task.name.trim() === '')
    })

    const canProceedToNext = computed(() => {
      return isValid.value && !isSaving.value
    })

    // Actions
    const initialize = async (projectCode: string) => {
      isLoading.value = true
      errors.value = {}

      try {
        // In real app, load from API
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500))

        // Mock data from Step 1
        scheduleData.value = {
          projectCode: projectCode || '25-00001',
          projectPeriod: {
            startDate: '2025-12-01',
            endDate: '2025-12-31'
          },
          salesGroup: '第一営業',
          salesPerson: '山田太郎',
          constructionManager: '鈴木一郎',
          schedule: new Map<string, number>(),
          totalDays: 0,
          totalPersonnel: 0
        }

        // Initialize workScheduleCells for existing tasks
        workTasks.value.forEach((task) => {
          if (task.startDate && task.endDate && task.totalQuantity && task.totalQuantity > 0) {
            const start = new Date(task.startDate)
            const end = new Date(task.endDate)
            const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
            const workersPerDay = Math.floor(task.totalQuantity / days)
            const remainder = task.totalQuantity % days

            const current = new Date(start)
            let dayIndex = 0
            while (current <= end) {
              const dateStr = formatDateString(current)
              const count = workersPerDay + (dayIndex < remainder ? 1 : 0)
              workScheduleCells.value.push({
                taskId: task.id,
                date: dateStr,
                workerCount: count
              })
              current.setDate(current.getDate() + 1)
              dayIndex++
            }
          }
        })

        isDirty.value = false

        // Mark current step as visited
        markStepAsVisited(projectCode, 2)
      } catch (error) {
        console.error('Failed to initialize Step 2:', error)
        errors.value.general = '初期化に失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const handleCheck = () => {
      errors.value = {}

      // Validation
      const hasValidTask = workTasks.value.some((task) => task.name.trim() !== '')
      if (!hasValidTask) {
        errors.value.general = '少なくとも1つの作業名称を入力してください'
        return
      }

      // Check worker counts
      const hasWorkerCounts = workScheduleCells.value.length > 0
      if (!hasWorkerCounts) {
        errors.value.general = '人員数を入力してください'
        return
      }

      alert('チェックOK: すべての入力が正しいです')
    }

    const handleClear = () => {
      showCancelDialog.value = true
    }

    const confirmCancel = () => {
      // Clear all data
      workTasks.value = [
        { id: '1', name: '' },
        { id: '2', name: '' },
        { id: '3', name: '' },
        { id: '4', name: '' },
        { id: '5', name: '' },
        { id: '6', name: '' },
        { id: '7', name: '' },
        { id: '8', name: '' }
      ]
      workScheduleCells.value = []
      isDirty.value = false
      showCancelDialog.value = false
    }

    const cancelCancelAction = () => {
      showCancelDialog.value = false
    }

    const saveDraft = async (): Promise<boolean> => {
      isSaving.value = true

      try {
        // In real app, save to API with status = DRAFT
        await new Promise((resolve) => setTimeout(resolve, 800))

        isDirty.value = false
        alert('一時保存しました')
        return true
      } catch (error) {
        errors.value.general = '保存に失敗しました'
        alert('保存に失敗しました')
        return false
      } finally {
        isSaving.value = false
      }
    }

    const handleSaveDraft = async () => {
      const ok = await saveDraft()
      if (ok) {
        // After saving draft from footer, navigate back to project list (UI-010)
        router.push({ name: ROUTE_NAMES.UI_010 })
      }
    }

    const handleHandoff = async () => {
      isSaving.value = true

      try {
        // In real app, save with status = AWAITING_SUBMISSION
        // and send Email Template 6 (handover notification) to CM
        await new Promise((resolve) => setTimeout(resolve, 800))

        isDirty.value = false
        alert('工事責任者に引き継ぎました')

        // Navigate back to project list (UI-010)
        router.push({ name: ROUTE_NAMES.UI_010 })
      } catch (error) {
        errors.value.general = '引き継ぎに失敗しました'
        alert('引き継ぎに失敗しました')
      } finally {
        isSaving.value = false
      }
    }

    const handleNext = () => {
      // Navigate to Step 3
      router.push({
        name: ROUTE_NAMES.UI_014,
        query: {
          projectCode: scheduleData.value.projectCode
        }
      })
    }

    const handleBack = () => {
      if (isDirty.value) {
        // Show confirmation dialog if there are unsaved changes
        showCancelDialog.value = true
      } else {
        // No unsaved changes, navigate directly to Step 1
        navigateToStep1()
      }
    }

    const navigateToStep1 = () => {
      router.push({
        name: ROUTE_NAMES.UI_012,
        query: {
          projectCode: scheduleData.value.projectCode
        }
      })
    }

    const handleSaveDraftAndNavigate = async () => {
      const ok = await saveDraft()
      if (ok) {
        // After saving from dialog, navigate back to Step 1
        navigateToStep1()
      }
    }

    const handleDiscardAndNavigate = () => {
      // Discard changes and navigate to Step 1
      navigateToStep1()
    }

    const updateTaskName = (taskId: string, name: string) => {
      const task = workTasks.value.find((t) => t.id === taskId)
      if (task) {
        task.name = name
        isDirty.value = true
      }
    }

    const updateWorkerCount = (taskId: string, date: string, count: number) => {
      const cellIndex = workScheduleCells.value.findIndex(
        (c) => c.taskId === taskId && c.date === date
      )

      if (cellIndex >= 0) {
        if (count > 0) {
          workScheduleCells.value[cellIndex]!.workerCount = count
        } else {
          // Remove cell if count is 0
          workScheduleCells.value.splice(cellIndex, 1)
        }
      } else if (count > 0) {
        // Add new cell
        workScheduleCells.value.push({
          taskId,
          date,
          workerCount: count
        })
      }

      isDirty.value = true
    }

    const addTask = () => {
      const newId = (workTasks.value.length + 1).toString()
      workTasks.value.push({
        id: newId,
        name: ''
      })
    }

    const removeTask = (taskId: string) => {
      // Remove task
      const taskIndex = workTasks.value.findIndex((t) => t.id === taskId)
      if (taskIndex >= 0) {
        workTasks.value.splice(taskIndex, 1)
      }

      // Remove all cells for this task
      workScheduleCells.value = workScheduleCells.value.filter((c) => c.taskId !== taskId)

      isDirty.value = true
    }

    const updateTaskPeriod = (taskId: string, startDate: string, endDate: string) => {
      const task = workTasks.value.find((t) => t.id === taskId)
      if (task) {
        // Remove old cells for this task
        workScheduleCells.value = workScheduleCells.value.filter((c) => c.taskId !== taskId)

        task.startDate = startDate
        task.endDate = endDate

        // Auto-create cells for each day in period if totalQuantity is set
        if (task.totalQuantity && task.totalQuantity > 0) {
          const start = new Date(startDate)
          const end = new Date(endDate)
          const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
          const workersPerDay = Math.floor(task.totalQuantity / days)
          const remainder = task.totalQuantity % days

          const current = new Date(start)
          let dayIndex = 0
          while (current <= end) {
            const dateStr = formatDateString(current)
            // Distribute remainder to first few days
            const count = workersPerDay + (dayIndex < remainder ? 1 : 0)
            workScheduleCells.value.push({
              taskId,
              date: dateStr,
              workerCount: count
            })
            current.setDate(current.getDate() + 1)
            dayIndex++
          }
        }

        isDirty.value = true
      }
    }

    const updateTaskTotalQuantity = (taskId: string, totalQuantity: number) => {
      const task = workTasks.value.find((t) => t.id === taskId)
      if (task) {
        task.totalQuantity = totalQuantity

        // If period is set, update cells
        if (task.startDate && task.endDate) {
          // Remove old cells for this task
          workScheduleCells.value = workScheduleCells.value.filter((c) => c.taskId !== taskId)

          if (totalQuantity > 0) {
            const start = new Date(task.startDate)
            const end = new Date(task.endDate)
            const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
            const workersPerDay = Math.floor(totalQuantity / days)
            const remainder = totalQuantity % days

            const current = new Date(start)
            let dayIndex = 0
            while (current <= end) {
              const dateStr = formatDateString(current)
              // Distribute remainder to first few days
              const count = workersPerDay + (dayIndex < remainder ? 1 : 0)
              workScheduleCells.value.push({
                taskId,
                date: dateStr,
                workerCount: count
              })
              current.setDate(current.getDate() + 1)
              dayIndex++
            }
          }
        }

        isDirty.value = true
      }
    }

    // Calculate 日別合計 (daily total) for a specific date
    const getDailyTotal = (date: string): number => {
      return workScheduleCells.value
        .filter((cell) => cell.date === date)
        .reduce((sum, cell) => sum + cell.workerCount, 0)
    }

    return {
      // State
      scheduleData,
      workTasks,
      workScheduleCells,
      isLoading,
      isSaving,
      errors,
      isDirty,
      showCancelDialog,

      // Computed
      stepIndicators,
      isValid,
      canProceedToNext,

      // Actions
      initialize,
      handleCheck,
      handleClear,
      handleSaveDraft,
      handleHandoff,
      handleNext,
      handleBack,
      handleSaveDraftAndNavigate,
      handleDiscardAndNavigate,
      confirmCancel,
      cancelCancelAction,
      updateTaskName,
      updateTaskPeriod,
      updateTaskTotalQuantity,
      updateWorkerCount,
      addTask,
      removeTask,
      getDailyTotal
    }
  })

export const useStep2Controller = createStep2ControllerStore()
export const createStep2ControllerWithDeps = createStep2ControllerStore
