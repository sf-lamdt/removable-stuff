/**
 * CONTROLLER — SC-03-01 Project Search & List
 *
 * Pinia store managing ViewModel State per SDD §4.0.
 * Server-side search / sort / pagination via API-03-01.
 * RBAC action visibility per SDD §6.
 *
 * ACT Reference:
 *   ACT-01: Page Load        ACT-04: Search       ACT-05: Sort
 *   ACT-06: Pagination       ACT-06b: Refresh     ACT-07: Row Click → DL-03-01
 *   ACT-08: Create           ACT-09: Edit         ACT-10: Submit
 *   ACT-11: Delete           ACT-12: Delete Req   ACT-13: Complete
 *   ACT-14: Export Excel
 */

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { ROLE_CODES } from '@/common/const/constants'
import { useAbortController } from '@/common/composables/useAbortController'
import { useErrorHandler } from '@/common/composables/useErrorHandler'
import { isAuthError, isCancelledError } from '@/common/errors/error.types'
import { useUserStore } from '@/stores/user'
import createProjectListRepository from '@/api/project/list/repository'
import createProjectListUseCase from '../usecases/project-list.usecase'
import type { ProjectItem, SearchFilters } from '../entities/entities'
import type { GetProjectListRequestDTO } from '@/api/project/list/types'

// ==================== Constants ====================

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const
const DEFAULT_PAGE_SIZE = 25
const DEFAULT_SORT_BY = 'created_at'
const DEFAULT_SORT_ORDER: 'asc' | 'desc' = 'desc'

// ==================== Store ====================

export const useProjectListController = defineStore('sc-03-01-controller', () => {
  const router = useRouter()
  const { getSignal, abort } = useAbortController()
  const { handleError } = useErrorHandler()
  const userStore = useUserStore()

  // Wire dependencies
  const repository = createProjectListRepository()
  const useCase = createProjectListUseCase(repository)

  // ==================== ViewModel State (SDD §4.0) ====================

  const isLoading = ref(false)
  const items = ref<ProjectItem[]>([])
  const totalCount = ref(0)
  const currentPage = ref(1)
  const pageSize = ref(DEFAULT_PAGE_SIZE)
  const sortBy = ref(DEFAULT_SORT_BY)
  const sortOrder = ref<'asc' | 'desc'>(DEFAULT_SORT_ORDER)
  const currentFilters = ref<SearchFilters>({})
  const errorMessage = ref<string | null>(null)

  // ==================== Derived State ====================

  /** Current user role code (SDD enum: CPIC/CM/Approver/SO/GA/Admin → ROLE_CODES) */
  const getUserRole = (): string => {
    return userStore.userData?.roles[0] ?? ''
  }

  /** Current user ID */
  const getUserId = (): string => {
    return userStore.userData?.userId ?? ''
  }

  // ==================== Core API Call ====================

  /** Build API-03-01 request params from current state */
  const buildRequestParams = (): GetProjectListRequestDTO => {
    const filters = currentFilters.value
    return {
      q: filters.q || undefined,
      project_name: filters.projectName || undefined,
      status: filters.status || undefined,
      dept_code: filters.deptCode || undefined,
      cm_id: filters.cmId || undefined,
      cpic_id: filters.cpicId || undefined,
      start_date_from: filters.startDateFrom || undefined,
      start_date_to: filters.startDateTo || undefined,
      customer_name: filters.customerName || undefined,
      page: currentPage.value,
      limit: pageSize.value,
      sort_by: sortBy.value,
      sort_order: sortOrder.value
    }
  }

  /** Fetch project list from API-03-01 */
  const fetchProjects = async (): Promise<void> => {
    isLoading.value = true
    errorMessage.value = null

    try {
      const result = await useCase.execute(buildRequestParams(), getSignal())
      console.log('API-03-01 result:', result) // --- IGNORE ---
      items.value = result.items
      totalCount.value = result.pagination.totalItems
    } catch (err) {
      if (isCancelledError(err)) return
      if (isAuthError(err)) {
        router.push({ name: ROUTE_NAMES.SC_01_01 })
        return
      }
      handleError(err)
      errorMessage.value = err instanceof Error ? err.message : 'エラーが発生しました'
    } finally {
      isLoading.value = false
    }
  }

  // ==================== ACT Handlers ====================

  /** ACT-01: Page Load — call API-03-01 with defaults */
  const initialize = async (): Promise<void> => {
    currentPage.value = 1
    pageSize.value = DEFAULT_PAGE_SIZE
    sortBy.value = DEFAULT_SORT_BY
    sortOrder.value = DEFAULT_SORT_ORDER
    currentFilters.value = {}
    await fetchProjects()
  }

  /** ACT-04 #01: Search — P-03-01 @search emit */
  const handleSearch = async (filters: SearchFilters): Promise<void> => {
    currentFilters.value = filters
    currentPage.value = 1
    await fetchProjects()
  }

  /** ACT-04 #02: Clear — P-03-01 @clear emit */
  const handleClear = async (): Promise<void> => {
    currentFilters.value = {}
    currentPage.value = 1
    sortBy.value = DEFAULT_SORT_BY
    sortOrder.value = DEFAULT_SORT_ORDER
    await fetchProjects()
  }

  /** ACT-05: Sort — click column header */
  const handleSort = async (column: string, order: 'asc' | 'desc'): Promise<void> => {
    sortBy.value = column
    sortOrder.value = order
    currentPage.value = 1
    await fetchProjects()
  }

  /** ACT-06 #01: Page change */
  const handlePageChange = async (page: number): Promise<void> => {
    currentPage.value = page
    await fetchProjects()
  }

  /** ACT-06 #02: Page size change */
  const handlePageSizeChange = async (size: number): Promise<void> => {
    pageSize.value = size
    currentPage.value = 1
    await fetchProjects()
  }

  /** ACT-06b: Refresh */
  const handleRefresh = async (): Promise<void> => {
    await fetchProjects()
  }

  /** ACT-08: Create → navigate to SC-03-02 */
  const handleCreate = (): void => {
    router.push({ name: ROUTE_NAMES.SC_03_02 })
  }

  /** ACT-09: Edit → navigate to SC-03-09 (DRAFT/AWAITING) or SC-03-10 (APPROVED) */
  const handleEdit = (item: ProjectItem): void => {
    if (item.status === 'APPROVED') {
      router.push({ name: ROUTE_NAMES.SC_03_10, params: { projectId: item.projectId } })
    } else {
      router.push({ name: ROUTE_NAMES.SC_03_09, params: { projectId: item.projectId } })
    }
  }

  /** ACT-10: Submit → navigate to SC-03-07 */
  const handleSubmit = (item: ProjectItem): void => {
    router.push({ name: ROUTE_NAMES.SC_03_07, params: { projectId: item.projectId } })
  }

  /** ACT-11: Delete confirm callback (from DL-03-03 @confirm) — API-03-05 DELETE + refresh */
  const handleDeleteConfirm = async (projectId: string): Promise<void> => {
    // TODO: call API-03-05 DELETE /projects/{projectId} when repository is ready
    void projectId
    await fetchProjects()
  }

  /** ACT-12: Delete Request → navigate to SC-03-08 */
  const handleDeleteRequest = (item: ProjectItem): void => {
    router.push({ name: ROUTE_NAMES.SC_03_08, params: { projectId: item.projectId } })
  }

  /** ACT-13: Complete Registration → navigate to SC-03-08 */
  const handleComplete = (item: ProjectItem): void => {
    router.push({ name: ROUTE_NAMES.SC_03_08, params: { projectId: item.projectId } })
  }

  /** ACT-07: Row Click → DL-03-01 detail callback → navigate to SC-03-08 */
  const handleViewDetail = (projectId: string): void => {
    router.push({ name: ROUTE_NAMES.SC_03_08, params: { projectId } })
  }

  /** DL-03-01: Copy callback — API-03-06 POST → navigate to SC-03-02 */
  const handleCopyProject = async (projectId: string): Promise<void> => {
    // TODO: call API-03-06 POST /projects/{projectId}/copy when repository is ready
    void projectId
    router.push({ name: ROUTE_NAMES.SC_03_02 })
  }

  /** ACT-14: Export Excel — API-12-08 POST */
  const handleExport = async (): Promise<void> => {
    // TODO: call API-12-08 POST /exports/project-list (Pattern C1 binary download)
  }

  // ==================== RBAC — Action Column Visibility (SDD §6) ====================

  const isEditVisible = (item: ProjectItem): boolean => {
    const role = getUserRole()
    const { status } = item
    if (status === 'DRAFT') return role === ROLE_CODES.ADMINISTRATOR
    if (status === 'AWAITING_SUBMISSION') {
      return [ROLE_CODES.INPUT_USER, ROLE_CODES.CONSTRUCTION_MANAGER, ROLE_CODES.ADMINISTRATOR].includes(role)
    }
    if (status === 'APPROVED') {
      return [ROLE_CODES.CONSTRUCTION_MANAGER, ROLE_CODES.ADMINISTRATOR].includes(role)
    }
    return false
  }

  const isSubmitVisible = (item: ProjectItem): boolean => {
    const role = getUserRole()
    return (
      item.status === 'AWAITING_SUBMISSION' &&
      [ROLE_CODES.CONSTRUCTION_MANAGER, ROLE_CODES.ADMINISTRATOR].includes(role)
    )
  }

  const isDeleteVisible = (item: ProjectItem): boolean => {
    return item.status === 'DRAFT' && item.canDelete === true
  }

  const isDeleteRequestVisible = (item: ProjectItem): boolean => {
    const role = getUserRole()
    return (
      ['AWAITING_SUBMISSION', 'APPROVED'].includes(item.status) &&
      [ROLE_CODES.CONSTRUCTION_MANAGER, ROLE_CODES.ADMINISTRATOR].includes(role)
    )
  }

  const isCompleteVisible = (item: ProjectItem): boolean => {
    const role = getUserRole()
    return (
      item.status === 'APPROVED' &&
      [ROLE_CODES.CONSTRUCTION_MANAGER, ROLE_CODES.ADMINISTRATOR].includes(role)
    )
  }

  /** Header: btn_create visible — all roles except GA (SDD §3) */
  const isCreateVisible = (): boolean => {
    return getUserRole() !== ROLE_CODES.AFFAIRS
  }

  /** Header: btn_export visible — SO/Admin only (SDD §3) */
  const isExportVisible = (): boolean => {
    const role = getUserRole()
    return [ROLE_CODES.OFFICER, ROLE_CODES.ADMINISTRATOR].includes(role)
  }

  // ==================== UI Helpers ====================

  /** Map status enum to badge color per API Common §9 */
  const getStatusColor = (status: string): string => {
    const colorMap: Record<string, string> = {
      DRAFT: 'grey',
      AWAITING_SUBMISSION: 'orange',
      SUBMITTED: 'info',
      APPROVED: 'success',
      REJECTED: 'error',
      COMPLETED: 'primary',
      DELETE_WAITING: 'warning',
      DELETED: 'grey-darken-2'
    }
    return colorMap[status] ?? 'default'
  }

  /** Format date range for col_period (SDD #9) */
  const formatPeriod = (startDate: string | null, endDate: string | null): string => {
    if (!startDate) return ''
    const fmt = (d: string) => {
      const date = new Date(d)
      return `${date.getMonth() + 1}/${date.getDate()}`
    }
    return endDate ? `${fmt(startDate)}～${fmt(endDate)}` : `${fmt(startDate)}～`
  }

  return {
    // State
    isLoading,
    items,
    totalCount,
    currentPage,
    pageSize,
    sortBy,
    sortOrder,
    currentFilters,
    errorMessage,

    // Constants
    PAGE_SIZE_OPTIONS,

    // Actions
    initialize,
    handleSearch,
    handleClear,
    handleSort,
    handlePageChange,
    handlePageSizeChange,
    handleRefresh,
    handleCreate,
    handleEdit,
    handleSubmit,
    handleDeleteConfirm,
    handleDeleteRequest,
    handleComplete,
    handleViewDetail,
    handleCopyProject,
    handleExport,

    // RBAC
    isEditVisible,
    isSubmitVisible,
    isDeleteVisible,
    isDeleteRequestVisible,
    isCompleteVisible,
    isCreateVisible,
    isExportVisible,

    // Helpers
    getUserRole,
    getUserId,
    getStatusColor,
    formatPeriod,

    // Lifecycle
    abort
  }
})
