/**
 * UI-030: Approval Queue
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { goBackHelper } from '@/common/composables/useGoBack'
import { STORAGE_KEYS } from '@/common/const/constants'
import type { User } from '@/common/entities/user.entities'
import type {
  ApprovalQueueItem,
  DeleteApprovalQueueItem,
  ApprovalQueueFilters
} from '../entities/entities'
import { MOCK_PROJECT_APPROVAL_QUEUE, MOCK_DELETE_APPROVAL_QUEUE } from '../consts/queue.constants'

interface ApprovalQueueController {
  // State
  activeTab: Ref<number> // 0: Project Approval, 1: Delete Approval
  projectItems: Ref<ApprovalQueueItem[]>
  deleteItems: Ref<DeleteApprovalQueueItem[]>
  filters: Ref<ApprovalQueueFilters>
  isLoading: Ref<boolean>
  errors: Ref<Record<string, string>>

  // Computed
  filteredProjectItems: Ref<ApprovalQueueItem[]>
  filteredDeleteItems: Ref<DeleteApprovalQueueItem[]>
  canSeeProjectTab: Ref<boolean>
  canSeeDeleteTab: Ref<boolean>
  isSafetyOfficer: Ref<boolean>
  hasMultipleTabs: Ref<boolean>

  // Actions
  initialize: () => Promise<void>
  loadProjectApprovalQueue: () => Promise<void>
  loadDeleteApprovalQueue: () => Promise<void>
  handleSearch: () => void
  handleClear: () => void
  handleProjectRowClick: (item: ApprovalQueueItem) => void
  handleDeleteRowClick: (item: DeleteApprovalQueueItem) => void
  handleBack: () => void
  setActiveTab: (tab: number) => void
}

interface ApprovalQueueControllerDeps {
  // For future repository injection
}

const createApprovalQueueControllerStore = (deps: ApprovalQueueControllerDeps = {}) =>
  defineStore('approvalQueueController', (): ApprovalQueueController => {
    const router = useRouter()

    // State
    const activeTab = ref(0) // 0: Project Approval, 1: Delete Approval
    const projectItems = ref<ApprovalQueueItem[]>([])
    const deleteItems = ref<DeleteApprovalQueueItem[]>([])
    const filters = ref<ApprovalQueueFilters>({
      projectCode: '',
      startDate: '',
      endDate: '',
      department: 'すべて',
      constructionManager: 'すべて'
    })
    const isLoading = ref(false)
    const errors = ref<Record<string, string>>({})

    // Get current user
    const getCurrentUser = (): User | null => {
      const userData = localStorage.getItem(STORAGE_KEYS.USER)
      if (userData) {
        try {
          return JSON.parse(userData) as User
        } catch (e) {
          return null
        }
      }
      return null
    }

    // Computed - Filtered project items
    const filteredProjectItems = computed(() => {
      let result = projectItems.value

      // Filter by project code (partial match)
      if (filters.value.projectCode) {
        const code = filters.value.projectCode.trim()
        result = result.filter((item) => item.projectCode.includes(code))
      }

      // Filter by date range
      if (filters.value.startDate) {
        const startDate = new Date(filters.value.startDate)
        result = result.filter((item) => item.submittedDate >= startDate)
      }
      if (filters.value.endDate) {
        const endDate = new Date(filters.value.endDate)
        endDate.setHours(23, 59, 59, 999) // End of day
        result = result.filter((item) => item.submittedDate <= endDate)
      }

      // Filter by department
      if (filters.value.department && filters.value.department !== 'すべて') {
        result = result.filter((item) => item.department === filters.value.department)
      }

      // Filter by construction manager
      if (filters.value.constructionManager && filters.value.constructionManager !== 'すべて') {
        result = result.filter(
          (item) => item.constructionManager === filters.value.constructionManager
        )
      }

      // Sort by submitted date (newest first)
      return result.sort((a, b) => b.submittedDate.getTime() - a.submittedDate.getTime())
    })

    // Get user role helpers
    const isApprover = (): boolean => {
      const user = getCurrentUser()
      if (!user?.roles) return false
      const approverRoles = ['APPROVER', 'APPROVER_L1', 'APPROVER_L2', 'APPROVER_L3']
      return user.roles.some((role) => approverRoles.includes(role))
    }

    const isSafetyOfficer = (): boolean => {
      const user = getCurrentUser()
      return user?.roles?.includes('OFFICER') || false
    }

    const isAdmin = (): boolean => {
      const user = getCurrentUser()
      return user?.roles?.includes('ADMINISTRATOR') || false
    }

    // Computed - Filtered delete items (filtered by user's approval stage)
    const filteredDeleteItems = computed(() => {
      let result = deleteItems.value

      // Filter by user's approval stage
      // Stage 1: APPROVER can see DELETE_WAITING_STAGE1
      // Stage 2: SAFETY_OFFICER can see DELETE_WAITING_STAGE2
      // Admin can see all stages
      if (isAdmin()) {
        // Admin sees all stages - no filtering (no-op, just for clarity)
        // result = result (this line is not needed, result is already itself)
      } else if (isApprover()) {
        result = result.filter((item) => item.status === 'DELETE_WAITING_STAGE1')
      } else if (isSafetyOfficer()) {
        result = result.filter((item) => item.status === 'DELETE_WAITING_STAGE2')
      } else {
        // Default: no items
        result = []
      }

      // Filter by project code (partial match)
      if (filters.value.projectCode) {
        const code = filters.value.projectCode.trim()
        result = result.filter((item) => item.projectCode.includes(code))
      }

      // Filter by date range
      if (filters.value.startDate) {
        const startDate = new Date(filters.value.startDate)
        result = result.filter((item) => item.requestDate >= startDate)
      }
      if (filters.value.endDate) {
        const endDate = new Date(filters.value.endDate)
        endDate.setHours(23, 59, 59, 999) // End of day
        result = result.filter((item) => item.requestDate <= endDate)
      }

      // Sort by request date (newest first)
      return result.sort((a, b) => b.requestDate.getTime() - a.requestDate.getTime())
    })

    // Computed - Role-based tab visibility
    const isSafetyOfficerRole = computed(() => isSafetyOfficer())
    const canSeeProjectTab = computed(() => {
      // Approver and Admin can see Project tab, SO cannot
      return isApprover() || isAdmin()
    })
    const canSeeDeleteTab = computed(() => {
      // All roles can see Delete tab
      return true
    })
    const hasMultipleTabs = computed(() => {
      // SO only sees Delete tab, others see both
      return canSeeProjectTab.value && canSeeDeleteTab.value
    })

    // Actions
    const initialize = async () => {
      isLoading.value = true
      errors.value = {}

      try {
        // Load data based on role
        if (canSeeProjectTab.value) {
          await loadProjectApprovalQueue()
        }
        if (canSeeDeleteTab.value) {
          await loadDeleteApprovalQueue()
        }

        // Set default tab based on role
        // SO only sees Delete tab (Tab 1), others default to Project tab (Tab 0)
        if (isSafetyOfficerRole.value) {
          activeTab.value = 1 // Delete tab
        } else {
          activeTab.value = 0 // Project tab (default)
        }
      } catch (error) {
        console.error('Failed to load approval queue:', error)
        errors.value.general = '承認キューの読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadProjectApprovalQueue = async () => {
      // In real app, load from API
      // const data = await approvalRepository.getProjectApprovalQueue()

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      projectItems.value = MOCK_PROJECT_APPROVAL_QUEUE
    }

    const loadDeleteApprovalQueue = async () => {
      // In real app, load from API
      // const data = await approvalRepository.getDeleteApprovalQueue()

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      deleteItems.value = MOCK_DELETE_APPROVAL_QUEUE
    }

    const handleSearch = () => {
      // Filtering is reactive via computed property
      console.log('Searching with filters:', filters.value)
    }

    const handleClear = () => {
      filters.value = {
        projectCode: '',
        startDate: '',
        endDate: '',
        department: 'すべて',
        constructionManager: 'すべて'
      }
    }

    const handleProjectRowClick = (item: ApprovalQueueItem) => {
      // Navigate to approval/reject screen (UI-031)
      router.push({
        name: ROUTE_NAMES.UI_031,
        params: { projectCode: item.projectCode }
      })
    }

    const handleDeleteRowClick = (item: DeleteApprovalQueueItem) => {
      // Navigate to UI-031 with deleteApproval action
      router.push({
        name: ROUTE_NAMES.UI_031,
        params: { projectCode: item.projectCode },
        query: { action: 'deleteApproval' }
      })
    }

    const handleBack = () => {
      goBackHelper(router, ROUTE_NAMES.DASHBOARD)
    }

    const setActiveTab = (tab: number) => {
      activeTab.value = tab
    }

    return {
      // State
      activeTab,
      projectItems,
      deleteItems,
      filters,
      isLoading,
      errors,

      // Computed
      filteredProjectItems,
      filteredDeleteItems,
      canSeeProjectTab,
      canSeeDeleteTab,
      isSafetyOfficer: isSafetyOfficerRole,
      hasMultipleTabs,

      // Actions
      initialize,
      loadProjectApprovalQueue,
      loadDeleteApprovalQueue,
      handleSearch,
      handleClear,
      handleProjectRowClick,
      handleDeleteRowClick,
      handleBack,
      setActiveTab
    }
  })

export const useApprovalQueueController = createApprovalQueueControllerStore()
export const createApprovalQueueControllerWithDeps = createApprovalQueueControllerStore
