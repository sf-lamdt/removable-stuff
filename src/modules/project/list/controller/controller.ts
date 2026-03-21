import { defineStore } from 'pinia'
import { ref, computed, watch, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { useAbortController } from '@/common/composables/useAbortController'
import { isCancelledError } from '@/common/errors/error.types'
import type { ProjectItem, SearchFilters, TableHeader, StatusColor } from '../entities/entities'
import type { SearchCondition } from '../entities/search.entities'
import { createSearchCondition } from '../entities/search.entities'
import type { ProjectListRepository } from '@/api/project/list/repository'
import createProjectListRepository from '@/api/project/list/repository'
import createProjectListUseCase from '../usecases/project-list.usecase'
import {
  TABLE_HEADERS,
  CUSTOMER_OPTIONS,
  STATUS_OPTIONS,
  DIVISION_OPTIONS,
  DEPARTMENT_OPTIONS,
  SECTION_OPTIONS,
  STATUS_COLOR_MAP
} from '../consts/project-list.constants'

interface ProjectListController {
  // State
  projects: Ref<ProjectItem[]>
  searchFilters: Ref<SearchFilters>
  searchConditions: Ref<SearchCondition[]>
  searchMode: Ref<'simple' | 'advanced'>
  tableHeaders: Ref<TableHeader[]>
  customerOptions: Ref<string[]>
  statusOptions: Ref<string[]>
  divisionOptions: Ref<{ title: string; value: string }[]>
  departmentOptions: Ref<{ title: string; value: string }[]>
  sectionOptions: Ref<{ title: string; value: string }[]>
  page: Ref<number>
  itemsPerPage: Ref<number>
  isLoading: Ref<boolean>
  errorMessage: Ref<string | null>
  isSelectionMode: Ref<boolean>
  selectedProjectForCopy: Ref<ProjectItem | null>
  showCopyDialog: Ref<boolean>

  // Computed
  filteredProjects: Ref<ProjectItem[]>
  paginatedProjects: Ref<ProjectItem[]>
  totalPages: Ref<number>

  // Actions
  load: () => Promise<void>
  handleSearch: () => void
  handleClear: () => void
  handleExport: () => void
  handleRowClick: (project: ProjectItem) => void
  handleEdit: (project: ProjectItem) => void
  handleDelete: (project: ProjectItem) => void
  handleDetail: (project: ProjectItem) => void
  getStatusColor: (status: string) => StatusColor
  handleCreateNew: () => void
  handleEnterSelectionMode: () => void
  handleCancelSelectionMode: () => void
  handleSelectProjectForCopy: (project: ProjectItem) => void
  handleCopySelected: () => void
  handleCopyProject: (project: ProjectItem) => void
  handleCloseCopyDialog: () => void
  canCopyProject: (project: ProjectItem) => boolean
  getAvailableActions: (project: ProjectItem) => string[]
  handleUpdateSearchConditions: (conditions: SearchCondition[]) => void
  handleUpdateSearchMode: (mode: 'simple' | 'advanced') => void
  handleSaveCurrentConditions: () => void
  abort: () => void
}

interface ProjectListControllerDeps {
  projectListRepository?: ProjectListRepository
}

const createProjectListControllerStore = (deps: ProjectListControllerDeps = {}) =>
  defineStore('projectListController', (): ProjectListController => {
    const router = useRouter()
    const { getSignal, abort } = useAbortController()
    const projectListRepository = deps.projectListRepository ?? createProjectListRepository()
    const projectListUseCase = createProjectListUseCase(projectListRepository)

    // State
    const projects = ref<ProjectItem[]>([])
    const totalItems = ref(0)
    const searchFilters = ref<SearchFilters>({
      projectCode: '',
      projectName: '',
      customer: 'すべて',
      status: [], // Empty array for multi-select
      workStartDateFrom: '',
      workStartDateTo: '',
      workPeriodFrom: '',
      workPeriodTo: '',
      submittedDateStart: '',
      submittedDateEnd: '',
      manager: undefined,
      cpic: undefined,
      division: 'ALL',
      department: 'ALL',
      section: 'ALL'
    })
    const searchConditions = ref<SearchCondition[]>([])
    const searchMode = ref<'simple' | 'advanced'>('advanced')
    const tableHeaders = ref<TableHeader[]>(TABLE_HEADERS)
    const customerOptions = ref<string[]>(CUSTOMER_OPTIONS)
    const statusOptions = ref<string[]>(STATUS_OPTIONS)
    const divisionOptions = ref(DIVISION_OPTIONS.map((o) => ({ title: o.name, value: o.code })))

    const departmentOptions = computed(() => {
      const selectedDivision = searchFilters.value.division
      const list = DEPARTMENT_OPTIONS.filter((d) => {
        if (d.code === 'ALL') return true
        if (selectedDivision === 'ALL') return true
        return d.divisionCode === selectedDivision
      })
      return list.map((o) => ({ title: o.name, value: o.code }))
    })

    const sectionOptions = computed(() => {
      const selectedDepartment = searchFilters.value.department
      const list = SECTION_OPTIONS.filter((s) => {
        if (s.code === 'ALL') return true
        if (selectedDepartment === 'ALL') return true
        return s.departmentCode === selectedDepartment
      })
      return list.map((o) => ({ title: o.name, value: o.code }))
    })

    // Reset cascading org selections
    watch(
      () => searchFilters.value.division,
      () => {
        searchFilters.value.department = 'ALL'
        searchFilters.value.section = 'ALL'
      }
    )

    watch(
      () => searchFilters.value.department,
      () => {
        searchFilters.value.section = 'ALL'
      }
    )
    const page = ref(1)
    const itemsPerPage = ref(25)
    const isLoading = ref(false)
    const errorMessage = ref<string | null>(null)
    const isSelectionMode = ref(false)
    const selectedProjectForCopy = ref<ProjectItem | null>(null)
    const showCopyDialog = ref(false) // Dialog for copy project selection

    // Helper: Get project property value based on search property
    const getProjectPropertyValue = (project: ProjectItem, property: string): any => {
      switch (property) {
        case 'projectCode':
          return project.code
        case 'projectName':
          return project.name
        case 'customer':
          return project.customer
        case 'status':
          return project.status
        case 'constructionManager':
        case 'manager':
          return project.manager
        case 'cpic':
          return project.cpic || ''
        case 'division':
          return project.division || ''
        case 'department':
          return project.department || ''
        case 'section':
          return project.section || ''
        case 'startDate':
        case 'endDate':
          // Parse period string like "2025-03-01 ~ 2025-08-31"
          if (project.period) {
            const parts = project.period.split(' ~ ')
            if (property === 'startDate' && parts[0]) {
              return parts[0].trim()
            }
            if (property === 'endDate' && parts[1]) {
              return parts[1].trim()
            }
          }
          return ''
        case 'submittedDate':
          // Submitted date not in ProjectItem yet, return empty for now
          return (project as any).submittedDate || ''
        default:
          return (project as any)[property]
      }
    }

    // Helper: Check if project matches a condition
    const matchesCondition = (project: ProjectItem, condition: SearchCondition): boolean => {
      const projectValue = getProjectPropertyValue(project, condition.property)
      const conditionValue = condition.value

      if (!projectValue && !conditionValue) return true
      if (!projectValue || !conditionValue) return false

      switch (condition.operator) {
        case 'LIKE':
          // Partial match (case-insensitive)
          return String(projectValue)
            .toLowerCase()
            .includes(String(conditionValue).toLowerCase().replace(/\*/g, ''))

        case 'IN':
          // Array contains
          if (Array.isArray(conditionValue)) {
            if (conditionValue.length === 0 || conditionValue.includes('すべて')) {
              return true
            }
            return conditionValue.includes(projectValue)
          }
          return projectValue === conditionValue || conditionValue === 'すべて'

        case 'BETWEEN':
          // Date/number range
          if (Array.isArray(conditionValue) && conditionValue.length === 2) {
            const [min, max] = conditionValue
            // For date comparison, convert to timestamp
            try {
              const projectDate = new Date(projectValue).getTime()
              const minDate = new Date(min).getTime()
              const maxDate = new Date(max).getTime()
              return projectDate >= minDate && projectDate <= maxDate
            } catch {
              return false
            }
          }
          return false

        case 'EQUALS':
          // Exact match
          return String(projectValue).toLowerCase() === String(conditionValue).toLowerCase()

        case 'GREATER_THAN':
          try {
            return new Date(projectValue).getTime() >= new Date(conditionValue).getTime()
          } catch {
            return false
          }

        case 'LESS_THAN':
          try {
            return new Date(projectValue).getTime() <= new Date(conditionValue).getTime()
          } catch {
            return false
          }

        default:
          return false
      }
    }

    // Computed
    const filteredProjects = computed(() => {
      const applyAdvancedDateFilters = (list: ProjectItem[]) => {
        const parsePeriod = (period: string): { start: Date | null; end: Date | null } => {
          const parts = period.split(' ~ ')
          const start = parts[0] ? new Date(parts[0].trim()) : null
          const end = parts[1] ? new Date(parts[1].trim()) : null
          return {
            start: start && !isNaN(start.getTime()) ? start : null,
            end: end && !isNaN(end.getTime()) ? end : null
          }
        }

        const startFrom = searchFilters.value.workStartDateFrom
          ? new Date(searchFilters.value.workStartDateFrom)
          : null
        const startTo = searchFilters.value.workStartDateTo
          ? new Date(searchFilters.value.workStartDateTo)
          : null
        const periodFrom = searchFilters.value.workPeriodFrom
          ? new Date(searchFilters.value.workPeriodFrom)
          : null
        const periodTo = searchFilters.value.workPeriodTo
          ? new Date(searchFilters.value.workPeriodTo)
          : null

        return list.filter((p) => {
          const { start, end } = parsePeriod(p.period || '')

          // 工事開始日: min ≤ 開始日 ≤ max
          if (startFrom && start && start.getTime() < startFrom.getTime()) return false
          if (startTo && start && start.getTime() > startTo.getTime()) return false
          if ((startFrom || startTo) && !start) return false

          // 工事期間: min ≤ 開始日 AND 終了日 ≤ max
          if (periodFrom && start && start.getTime() < periodFrom.getTime()) return false
          if (periodTo && end && end.getTime() > periodTo.getTime()) return false
          if ((periodFrom || periodTo) && (!start || !end)) return false

          return true
        })
      }

      if (searchMode.value === 'advanced' && searchConditions.value.length > 0) {
        // Advanced search with AND/OR logic
        const andConditions = searchConditions.value.filter((c) => c.zone === 'and')
        const orConditions = searchConditions.value.filter((c) => c.zone === 'or')

        const base = projects.value.filter((project) => {
          // Apply AND conditions (all must match)
          if (andConditions.length > 0) {
            const matchesAnd = andConditions.every((condition) =>
              matchesCondition(project, condition)
            )
            if (!matchesAnd) return false
          }

          // Apply OR conditions (any can match)
          if (orConditions.length > 0) {
            const matchesOr = orConditions.some((condition) => matchesCondition(project, condition))
            if (!matchesOr) return false
          }

          return true
        })

        return applyAdvancedDateFilters(base)
      } else {
        // Simple search (traditional mode)
        const base = projects.value.filter((project) => {
          if (
            searchFilters.value.projectCode &&
            !project.code.toLowerCase().includes(searchFilters.value.projectCode.toLowerCase())
          )
            return false
          if (
            searchFilters.value.projectName &&
            !project.name.toLowerCase().includes(searchFilters.value.projectName.toLowerCase())
          )
            return false
          if (
            searchFilters.value.customer !== 'すべて' &&
            project.customer !== searchFilters.value.customer
          )
            return false

          // Handle single or array status
          const statusFilter = searchFilters.value.status
          if (statusFilter) {
            if (Array.isArray(statusFilter)) {
              if (statusFilter.length > 0 && !statusFilter.includes('すべて')) {
                if (!statusFilter.includes(project.status)) return false
              }
            } else {
              if (statusFilter !== 'すべて' && project.status !== statusFilter) return false
            }
          }

          return true
        })

        return applyAdvancedDateFilters(base)
      }
    })

    const paginatedProjects = computed(() => {
      const start = (page.value - 1) * itemsPerPage.value
      const end = start + itemsPerPage.value
      return filteredProjects.value.slice(start, end)
    })

    const totalPages = computed(() => {
      return Math.ceil(filteredProjects.value.length / itemsPerPage.value)
    })

    // Actions
    const load = async () => {
      isLoading.value = true
      errorMessage.value = null

      try {
        const response = await projectListUseCase.execute(
          {
            page: page.value,
            limit: itemsPerPage.value,
            filters: searchFilters.value,
            searchMode: searchMode.value,
            sortBy: undefined,
            sortOrder: undefined,
            conditions: searchMode.value === 'advanced' ? searchConditions.value : undefined
          },
          getSignal()
        )

        projects.value = response.items
        totalItems.value = response.pagination.totalItems
      } catch (e) {
        if (isCancelledError(e)) return
        errorMessage.value = 'Unable to load projects'
        // eslint-disable-next-line no-console
        console.error('Project list load error', e)
      } finally {
        isLoading.value = false
      }
    }

    // Helper: Get condition by property
    const getCondition = (property: string): SearchCondition | undefined => {
      return searchConditions.value.find((c) => c.property === property)
    }

    // Helper: Add or update condition from filter input
    const addOrUpdateCondition = (
      property: string,
      value: any,
      zone: 'and' | 'or' = 'and'
    ): void => {
      if (!value || (Array.isArray(value) && value.length === 0) || value === 'すべて') {
        // Remove if value is empty or default
        searchConditions.value = searchConditions.value.filter((c) => c.property !== property)
        return
      }

      const existing = getCondition(property)

      if (existing) {
        // Update existing
        existing.value = value
        existing.zone = zone
      } else {
        // Create new
        searchConditions.value.push(createSearchCondition(property as any, value, zone))
      }
    }

    // Auto-create conditions from filter inputs (only in advanced mode)
    // Note: Using immediate: false to prevent infinite loops
    watch(
      () => searchFilters.value,
      () => {
        if (searchMode.value === 'advanced') {
          // Auto-create conditions from filters
          if (searchFilters.value.projectCode) {
            addOrUpdateCondition('projectCode', searchFilters.value.projectCode, 'and')
          } else {
            // Remove if empty
            const existing = getCondition('projectCode')
            if (existing) {
              searchConditions.value = searchConditions.value.filter((c) => c.id !== existing.id)
            }
          }

          if (searchFilters.value.projectName) {
            addOrUpdateCondition('projectName', searchFilters.value.projectName, 'and')
          } else {
            const existing = getCondition('projectName')
            if (existing) {
              searchConditions.value = searchConditions.value.filter((c) => c.id !== existing.id)
            }
          }

          if (searchFilters.value.customer && searchFilters.value.customer !== 'すべて') {
            addOrUpdateCondition('customer', searchFilters.value.customer, 'and')
          } else {
            const existing = getCondition('customer')
            if (existing) {
              searchConditions.value = searchConditions.value.filter((c) => c.id !== existing.id)
            }
          }

          // Handle status (can be array or string)
          const statusValue = searchFilters.value.status
          if (statusValue) {
            const statusArray = Array.isArray(statusValue) ? statusValue : [statusValue]
            if (statusArray.length > 0 && !statusArray.includes('すべて')) {
              addOrUpdateCondition('status', statusArray, 'and')
            } else {
              const existing = getCondition('status')
              if (existing) {
                searchConditions.value = searchConditions.value.filter((c) => c.id !== existing.id)
              }
            }
          } else {
            const existing = getCondition('status')
            if (existing) {
              searchConditions.value = searchConditions.value.filter((c) => c.id !== existing.id)
            }
          }

          // Date range mapping (工事開始日 from/to -> startDate BETWEEN, 工事期間 from/to -> endDate BETWEEN)
          if (searchFilters.value.workStartDateFrom || searchFilters.value.workStartDateTo) {
            addOrUpdateCondition(
              'startDate',
              [
                searchFilters.value.workStartDateFrom || '',
                searchFilters.value.workStartDateTo || ''
              ],
              'and'
            )
          } else {
            const existing = getCondition('startDate')
            if (existing) {
              searchConditions.value = searchConditions.value.filter((c) => c.id !== existing.id)
            }
          }

          if (searchFilters.value.workPeriodFrom || searchFilters.value.workPeriodTo) {
            addOrUpdateCondition(
              'endDate',
              [searchFilters.value.workPeriodFrom || '', searchFilters.value.workPeriodTo || ''],
              'and'
            )
          } else {
            const existing = getCondition('endDate')
            if (existing) {
              searchConditions.value = searchConditions.value.filter((c) => c.id !== existing.id)
            }
          }

          if (searchFilters.value.submittedDateStart && searchFilters.value.submittedDateEnd) {
            addOrUpdateCondition(
              'submittedDate',
              [searchFilters.value.submittedDateStart, searchFilters.value.submittedDateEnd],
              'and'
            )
          } else {
            const existing = getCondition('submittedDate')
            if (existing) {
              searchConditions.value = searchConditions.value.filter((c) => c.id !== existing.id)
            }
          }

          if (searchFilters.value.manager) {
            addOrUpdateCondition('constructionManager', searchFilters.value.manager, 'and')
          } else {
            const existing = getCondition('constructionManager')
            if (existing) {
              searchConditions.value = searchConditions.value.filter((c) => c.id !== existing.id)
            }
          }

          if (searchFilters.value.cpic) {
            addOrUpdateCondition('cpic', searchFilters.value.cpic, 'and')
          } else {
            const existing = getCondition('cpic')
            if (existing) {
              searchConditions.value = searchConditions.value.filter((c) => c.id !== existing.id)
            }
          }

          // Organization mapping (division/department/section)
          if (searchFilters.value.division !== 'ALL') {
            addOrUpdateCondition('division', searchFilters.value.division, 'and')
          } else {
            const existing = getCondition('division')
            if (existing) {
              searchConditions.value = searchConditions.value.filter((c) => c.id !== existing.id)
            }
          }

          if (searchFilters.value.department !== 'ALL') {
            addOrUpdateCondition('department', searchFilters.value.department, 'and')
          } else {
            const existing = getCondition('department')
            if (existing) {
              searchConditions.value = searchConditions.value.filter((c) => c.id !== existing.id)
            }
          }

          if (searchFilters.value.section !== 'ALL') {
            addOrUpdateCondition('section', searchFilters.value.section, 'and')
          } else {
            const existing = getCondition('section')
            if (existing) {
              searchConditions.value = searchConditions.value.filter((c) => c.id !== existing.id)
            }
          }
        }
      },
      { deep: true, immediate: false }
    )

    const handleSearch = () => {
      page.value = 1
      // Filtering is handled by computed filteredProjects
    }

    const handleClear = () => {
      searchFilters.value = {
        projectCode: '',
        projectName: '',
        customer: 'すべて',
        status: [], // Empty array for multi-select
        workStartDateFrom: '',
        workStartDateTo: '',
        workPeriodFrom: '',
        workPeriodTo: '',
        submittedDateStart: '',
        submittedDateEnd: '',
        manager: undefined,
        cpic: undefined,
        division: 'ALL',
        department: 'ALL',
        section: 'ALL'
      }
      searchConditions.value = []
      page.value = 1
    }

    // Handle update search conditions (from ConditionBuilderCard)
    const handleUpdateSearchConditions = (conditions: SearchCondition[]) => {
      searchConditions.value = conditions
      page.value = 1
    }

    // Handle update search mode
    const handleUpdateSearchMode = (mode: 'simple' | 'advanced') => {
      searchMode.value = mode
      // Do NOT clear conditions when switching to simple; just ignore them in filtering.
      // When switching to advanced, trigger a sync from current filters.
      if (mode === 'advanced') {
        searchFilters.value = { ...searchFilters.value }
      }
    }

    // Handle save current conditions as filter
    const handleSaveCurrentConditions = () => {
      // TODO: Open dialog to save filter name
      // For now, show alert
      const filterName = prompt('フィルター名を入力してください:')
      if (filterName) {
        // Save to localStorage (will be moved to server-side later)
        const savedFilters = JSON.parse(localStorage.getItem('saved_search_filters') || '[]')
        const newFilter = {
          id: Date.now().toString(),
          name: filterName,
          filters: { ...searchFilters.value },
          conditions: [...searchConditions.value],
          mode: searchMode.value,
          createdAt: new Date().toISOString()
        }
        savedFilters.push(newFilter)
        // Max 5 filters per user
        if (savedFilters.length > 5) {
          savedFilters.shift() // Remove oldest
        }
        localStorage.setItem('saved_search_filters', JSON.stringify(savedFilters))
        alert(`フィルター "${filterName}" を保存しました`)
      }
    }

    const handleExport = async () => {
      alert('Exported')
    }

    const handleRowClick = (project: ProjectItem) => {
      router.push({
        name: ROUTE_NAMES.UI_016,
        params: { projectCode: project.code },
        query: { from: 'list' }
      })
    }

    const handleEdit = (project: ProjectItem) => {
      // Check if project is APPROVED - edit creates new version
      if (project.status === '承認済' || project.status === '承認後') {
        router.push({
          name: ROUTE_NAMES.UI_020,
          params: { projectCode: project.code }
        })
      } else {
        // DRAFT or AWAITING_SUBMISSION - regular edit
        router.push({
          name: ROUTE_NAMES.UI_019,
          params: { projectCode: project.code }
        })
      }
    }

    const handleDelete = (project: ProjectItem) => {
      if (confirm(`工事コード ${project.code} を削除してもよろしいですか？`)) {
        // In real app, this would call delete API
        console.log('Delete project:', project.code)
      }
    }

    const handleDetail = (project: ProjectItem) => {
      router.push({
        name: ROUTE_NAMES.UI_016,
        params: { projectCode: project.code },
        query: { from: 'list' }
      })
    }

    const getStatusColor = (status: string): StatusColor => {
      return STATUS_COLOR_MAP[status] ?? 'default'
    }

    // Check if project can be copied based on status and permissions
    const canCopyProject = (project: ProjectItem): boolean => {
      const status = project.status

      // DELETED cannot be copied (only visible to admins, archived)
      if (status === '削除済') {
        return false
      }

      // DELETE_WAITING: Can be copied (project still exists, just waiting for approval)
      // REJECTED: Can be copied (user may want to create new version based on rejected one)
      // All other statuses: Can be copied
      if (
        status === '一時保存' ||
        status === '申請待ち中' ||
        status === '申請中' ||
        status === '承認済' ||
        status === '承認後' ||
        status === '完了' ||
        status === '削除申請中' ||
        status === '却下'
      ) {
        // In real app, check if user has view access
        return true
      }

      return false
    }

    // Get available actions for a project based on status
    const getAvailableActions = (project: ProjectItem): string[] => {
      const status = project.status
      const actions: string[] = []

      switch (status) {
        case '一時保存': // DRAFT
          actions.push('edit', 'delete', 'copy')
          break
        case '申請待ち中': // AWAITING_SUBMISSION
          actions.push('edit', 'submit', 'deleteRequest', 'copy')
          break
        case '申請中': // SUBMITTED
          actions.push('copy')
          break
        case '承認済': // APPROVED
        case '承認後': // APPROVED (after approval, version locked)
          actions.push('edit', 'complete', 'deleteRequest', 'copy')
          break
        case '完了': // COMPLETED
          actions.push('copy')
          break
        case '却下': // REJECTED
          actions.push('edit', 'delete', 'copy')
          break
        case '削除申請中': // DELETE_WAITING
          // No actions for regular users, approvers see approve/reject
          break
        case '削除済': // DELETED
          // No actions (Admin view only)
          break
      }

      return actions
    }

    // Handle create new project (新規入力)
    const handleCreateNew = () => {
      router.push({
        name: ROUTE_NAMES.UI_012
      })
    }

    // Handle enter selection mode (選択して複製)
    const handleEnterSelectionMode = () => {
      isSelectionMode.value = true
      selectedProjectForCopy.value = null
    }

    // Handle close copy dialog (not used currently)
    const handleCloseCopyDialog = () => {
      showCopyDialog.value = false
    }

    // Handle cancel selection mode
    const handleCancelSelectionMode = () => {
      isSelectionMode.value = false
      selectedProjectForCopy.value = null
    }

    // Handle select project for copy in selection mode
    const handleSelectProjectForCopy = (project: ProjectItem) => {
      if (isSelectionMode.value && canCopyProject(project)) {
        selectedProjectForCopy.value = project
      }
    }

    // Handle copy selected project (複製して作成)
    const handleCopySelected = () => {
      if (!selectedProjectForCopy.value) return

      router.push({
        name: ROUTE_NAMES.UI_012,
        query: {
          mode: 'copy',
          projectCode: selectedProjectForCopy.value.code
        }
      })

      // Exit selection mode
      handleCancelSelectionMode()
    }

    // Handle copy project from row button (複製)
    const handleCopyProject = (project: ProjectItem) => {
      if (!canCopyProject(project)) return

      router.push({
        name: ROUTE_NAMES.UI_012,
        query: {
          mode: 'copy',
          projectCode: project.code
        }
      })
    }

    return {
      // State
      projects,
      searchFilters,
      searchConditions,
      searchMode,
      tableHeaders,
      customerOptions,
      statusOptions,
      divisionOptions,
      departmentOptions,
      sectionOptions,
      page,
      itemsPerPage,
      isLoading,
      errorMessage,
      isSelectionMode,
      selectedProjectForCopy,
      showCopyDialog,

      // Computed
      filteredProjects,
      paginatedProjects,
      totalPages,

      // Actions
      load,
      handleSearch,
      handleClear,
      handleExport,
      handleRowClick,
      handleEdit,
      handleDelete,
      handleDetail,
      getStatusColor,
      handleCreateNew,
      handleEnterSelectionMode,
      handleCancelSelectionMode,
      handleSelectProjectForCopy,
      handleCopySelected,
      handleCopyProject,
      handleCloseCopyDialog,
      canCopyProject,
      getAvailableActions,
      handleUpdateSearchConditions,
      handleUpdateSearchMode,
      handleSaveCurrentConditions,
      abort
    }
  })

export const useProjectListController = createProjectListControllerStore()
export const createProjectListControllerWithDeps = createProjectListControllerStore
