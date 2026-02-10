/**
 * UI-042: Completion Reminders
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { OverdueProject } from '../entities/entities'
import { MOCK_OVERDUE_PROJECTS, DEFAULT_EMAIL_TEMPLATE } from '../consts/reminder.constants'

interface CompletionReminderController {
  // State
  overdueProjects: Ref<OverdueProject[]>
  selectedProjects: Ref<string[]>
  emailTemplate: Ref<string>
  isLoading: Ref<boolean>
  isSending: Ref<boolean>
  errors: Ref<Record<string, string>>
  filters: Ref<{
    endDate: string // v5.7: single date instead of range
    branchOffice: string
    department: string
  }>

  // Computed
  selectedProjectsData: Ref<OverdueProject[]>

  // Actions
  initialize: () => Promise<void>
  loadOverdueProjects: () => Promise<void>
  toggleProjectSelection: (projectCode: string) => void
  toggleSelectAll: (selected: boolean) => void
  handleSendReminders: () => Promise<void>
  applyFilters: () => void
  resetFilters: () => void
  handleBack: () => void
}

interface CompletionReminderControllerDeps {}

const createCompletionReminderControllerStore = (deps: CompletionReminderControllerDeps = {}) =>
  defineStore('completionReminderController', (): CompletionReminderController => {
    const router = useRouter()

    // State
    const overdueProjects = ref<OverdueProject[]>([])
    const selectedProjects = ref<string[]>([])
    const emailTemplate = ref<string>(DEFAULT_EMAIL_TEMPLATE)
    const isLoading = ref(false)
    const isSending = ref(false)
    const errors = ref<Record<string, string>>({})
    const filters = ref({
      endDate: '', // v5.7: single date - filter projects with endDate ≤ selected date AND Status ≠ COMPLETED
      branchOffice: 'ALL',
      department: 'ALL'
    })

    // Computed
    const selectedProjectsData = computed(() => {
      return overdueProjects.value.filter((p) => selectedProjects.value.includes(p.code))
    })

    // Actions
    const initialize = async () => {
      isLoading.value = true
      errors.value = {}

      try {
        await loadOverdueProjects()
      } catch (error) {
        console.error('Failed to load overdue projects:', error)
        errors.value.general = '期限超過工事の読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadOverdueProjects = async () => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))
      overdueProjects.value = MOCK_OVERDUE_PROJECTS
    }

    const toggleProjectSelection = (projectCode: string) => {
      const index = selectedProjects.value.indexOf(projectCode)
      if (index > -1) {
        selectedProjects.value.splice(index, 1)
      } else {
        selectedProjects.value.push(projectCode)
      }
    }

    const toggleSelectAll = (selected: boolean) => {
      if (selected) {
        selectedProjects.value = overdueProjects.value.map((p) => p.code)
      } else {
        selectedProjects.value = []
      }
    }

    const handleSendReminders = async () => {
      if (selectedProjects.value.length === 0) {
        alert('工事を選択してください')
        return
      }

      if (
        !confirm(`${selectedProjects.value.length}件のプロジェクトに督促メールを送信しますか？`)
      ) {
        return
      }

      isSending.value = true
      try {
        // Simulate API call to send emails
        await new Promise((resolve) => setTimeout(resolve, 1500))

        // Update last reminder date
        overdueProjects.value.forEach((p) => {
          if (selectedProjects.value.includes(p.code)) {
            p.lastReminderDate = new Date().toISOString().split('T')[0]!
          }
        })

        selectedProjects.value = []
        alert('督促メールを送信しました')
      } catch (error) {
        console.error('Failed to send reminders:', error)
        alert('督促メール送信に失敗しました')
      } finally {
        isSending.value = false
      }
    }

    const applyFilters = () => {
      // Filter logic (v5.7):
      // Extract all projects where:
      // - 工事終了日 ≤ selected date AND
      // - Status ≠ COMPLETED
      // Additional filters: branchOffice, department
      void loadOverdueProjects()
    }

    const resetFilters = () => {
      filters.value = {
        endDate: '',
        branchOffice: 'ALL',
        department: 'ALL'
      }
      void loadOverdueProjects()
    }

    const handleBack = () => {
      router.push({ name: ROUTE_NAMES.DASHBOARD })
    }

    return {
      overdueProjects,
      selectedProjects,
      emailTemplate,
      isLoading,
      isSending,
      errors,
      filters,
      selectedProjectsData,
      initialize,
      loadOverdueProjects,
      toggleProjectSelection,
      toggleSelectAll,
      handleSendReminders,
      applyFilters,
      resetFilters,
      handleBack
    }
  })

export const useCompletionReminderController = createCompletionReminderControllerStore()
export const createCompletionReminderControllerWithDeps = createCompletionReminderControllerStore
