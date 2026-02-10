/**
 * UI-041: RA Meeting Management
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { goBackHelper } from '@/common/composables/useGoBack'
import type { RAMeetingProject, RAMeetingFilters } from '../entities/entities'
import { MOCK_RA_PROJECTS } from '../consts/ra-meeting.constants'

interface RAMeetingController {
  // State
  activeTab: Ref<'NOT_CONDUCTED' | 'CONDUCTED'>
  projects: Ref<RAMeetingProject[]>
  selectedProjects: Ref<string[]>
  filters: Ref<RAMeetingFilters>
  isLoading: Ref<boolean>
  errors: Ref<Record<string, string>>

  // Computed
  filteredProjects: Ref<RAMeetingProject[]>

  // Actions
  initialize: () => Promise<void>
  loadProjects: () => Promise<void>
  handleTabChange: (tab: 'NOT_CONDUCTED' | 'CONDUCTED') => void
  handleFilter: () => void
  handleClearFilters: () => void
  toggleProjectSelection: (projectCode: string) => void
  toggleSelectAll: (selected: boolean) => void
  handleMarkAsConducted: () => Promise<void>
  handleMarkAsNotConducted: () => Promise<void>
  handleProjectClick: (project: RAMeetingProject) => void
  handleBack: () => void
}

interface RAMeetingControllerDeps {}

const createRAMeetingControllerStore = (deps: RAMeetingControllerDeps = {}) =>
  defineStore('raMeetingController', (): RAMeetingController => {
    const router = useRouter()

    // State
    const activeTab = ref<'NOT_CONDUCTED' | 'CONDUCTED'>('NOT_CONDUCTED')
    const projects = ref<RAMeetingProject[]>([])
    const selectedProjects = ref<string[]>([])
    const filters = ref<RAMeetingFilters>({
      projectCode: '', // v5.7: 工事コード (partial match)
      department: 'すべて',
      startDate: '',
      endDate: '',
      constructionManager: ''
      // v6.2: branchOffice filter removed
    })
    const isLoading = ref(false)
    const errors = ref<Record<string, string>>({})

    // Computed
    const filteredProjects = computed(() => {
      let result = projects.value.filter((p) => p.status === activeTab.value)

      // v5.7: Project Code filter (partial match)
      if (filters.value.projectCode) {
        result = result.filter((p) =>
          p.code.toLowerCase().includes(filters.value.projectCode.toLowerCase())
        )
      }

      if (filters.value.department !== 'すべて') {
        result = result.filter((p) => p.department === filters.value.department)
      }

      // Date range filter
      if (filters.value.startDate) {
        result = result.filter((p) => {
          // Filter by project period or meeting date based on status
          if (p.status === 'CONDUCTED' && p.meetingDate) {
            return p.meetingDate >= filters.value.startDate
          }
          // For NOT_CONDUCTED, filter by project period if available
          return true
        })
      }

      if (filters.value.endDate) {
        result = result.filter((p) => {
          if (p.status === 'CONDUCTED' && p.meetingDate) {
            return p.meetingDate <= filters.value.endDate
          }
          return true
        })
      }

      // CM filter (autocomplete - partial match)
      if (filters.value.constructionManager) {
        result = result.filter((p) =>
          p.constructionManager
            .toLowerCase()
            .includes(filters.value.constructionManager.toLowerCase())
        )
      }

      // v6.2: branchOffice filter removed

      return result
    })

    // Actions
    const initialize = async () => {
      isLoading.value = true
      errors.value = {}

      try {
        await loadProjects()
      } catch (error) {
        console.error('Failed to load RA meeting projects:', error)
        errors.value.general = 'RAミーティング実施情報の読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadProjects = async () => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))
      projects.value = MOCK_RA_PROJECTS
    }

    const handleTabChange = (tab: 'NOT_CONDUCTED' | 'CONDUCTED') => {
      activeTab.value = tab
      selectedProjects.value = []
    }

    const handleFilter = () => {
      // Filtering is reactive via computed property
      console.log('Filtering with:', filters.value)
    }

    const handleClearFilters = () => {
      filters.value = {
        projectCode: '',
        department: 'すべて',
        startDate: '',
        endDate: '',
        constructionManager: ''
        // v6.2: branchOffice filter removed
      }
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
        selectedProjects.value = filteredProjects.value.map((p) => p.code)
      } else {
        selectedProjects.value = []
      }
    }

    const handleMarkAsConducted = async () => {
      if (selectedProjects.value.length === 0) {
        alert('プロジェクトを選択してください')
        return
      }

      if (!confirm(`${selectedProjects.value.length}件のプロジェクトを実施済にしますか？`)) {
        return
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Update status
      projects.value.forEach((p) => {
        if (selectedProjects.value.includes(p.code)) {
          p.status = 'CONDUCTED'
          p.meetingDate = new Date().toISOString().split('T')[0]!
        }
      })

      selectedProjects.value = []
      alert('実施済に変更しました')
    }

    const handleMarkAsNotConducted = async () => {
      if (selectedProjects.value.length === 0) {
        alert('プロジェクトを選択してください')
        return
      }

      if (!confirm(`${selectedProjects.value.length}件のプロジェクトを未実施に戻しますか？`)) {
        return
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Update status
      projects.value.forEach((p) => {
        if (selectedProjects.value.includes(p.code)) {
          p.status = 'NOT_CONDUCTED'
          p.meetingDate = null
        }
      })

      selectedProjects.value = []
      alert('未実施に戻しました')
    }

    const handleProjectClick = (project: RAMeetingProject) => {
      router.push({
        name: ROUTE_NAMES.UI_016,
        params: { projectCode: project.code }
      })
    }

    const handleBack = () => {
      goBackHelper(router, ROUTE_NAMES.DASHBOARD)
    }

    return {
      activeTab,
      projects,
      selectedProjects,
      filters,
      isLoading,
      errors,
      filteredProjects,
      initialize,
      loadProjects,
      handleTabChange,
      handleFilter,
      handleClearFilters,
      toggleProjectSelection,
      toggleSelectAll,
      handleMarkAsConducted,
      handleMarkAsNotConducted,
      handleProjectClick,
      handleBack
    }
  })

export const useRAMeetingController = createRAMeetingControllerStore()
export const createRAMeetingControllerWithDeps = createRAMeetingControllerStore
