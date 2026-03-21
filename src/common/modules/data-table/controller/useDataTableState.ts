/**
 * DATA TABLE CONTROLLER (P-08-06)
 *
 * Composable that manages shared data table state and actions.
 * Used by all list screens (SC-03-01, SC-04-01, SC-05-01, SC-07-01, etc.).
 *
 * This controller is the **ONLY** layer allowed to use:
 * - Vue reactivity APIs (ref, computed, reactive)
 * - localStorage / sessionStorage
 * - Vue Router (useRouter)
 * - Pinia stores (useToast)
 */

import { ref, computed } from 'vue'
import type {
  TableRowItem,
  SortState,
  SortOrder,
  PaginationMeta,
  DataTableConfig
} from '../entities/entities'
import { DEFAULT_PAGE_SIZE } from '../consts/data-table.constants'
import { useToast } from '@/common/composables/useToast'

// ==================== Controller Types ====================

export interface DataTableState<T extends TableRowItem = TableRowItem> {
  /** Items currently displayed in the table */
  items: T[]
  /** Pagination metadata from API */
  pagination: PaginationMeta
  /** Current sort state */
  sort: SortState | null
  /** Previous sort state (for reverting on error) */
  previousSort: SortState | null
  /** Row selection keys */
  selectedKeys: Set<string>
  /** Loading state */
  loadingState: 'idle' | 'loading' | 'error'
  /** Error message */
  errorMessage: string | null
  /** Active filters (passed by consumer) */
  filters: Record<string, unknown>
}

export interface DataTableActions<T extends TableRowItem = TableRowItem> {
  /** Fetch / refresh data with current state */
  loadData: () => Promise<void>
  /** Reload with current filters + sort + page (refresh button) */
  refresh: () => Promise<void>

  // Sort actions
  /** Handle column header click — cycles unsorted→asc→desc→unsorted */
  handleSort: (key: string) => Promise<void>
  /** Revert to previous sort after API error */
  revertSort: () => void

  // Pagination actions
  /** Navigate to a specific page */
  goToPage: (page: number) => Promise<void>
  /** Navigate to previous page */
  goToPrevPage: () => Promise<void>
  /** Navigate to next page */
  goToNextPage: () => Promise<void>
  /** Change page size and reset to page 1 */
  changePageSize: (size: number) => Promise<void>

  // Selection actions
  /** Toggle a single row by key */
  toggleSelection: (key: string) => void
  /** Select all visible rows */
  selectAllVisible: () => void
  /** Deselect all visible rows */
  deselectAllVisible: () => void
  /** Toggle all visible rows selection */
  toggleAllVisible: () => void
  /** Clear all selections */
  clearSelection: () => void

  // State setters
  /** Update filters and reset to page 1 */
  setFilters: (filters: Record<string, unknown>) => void
  /** Replace current items (for parent to populate) */
  setItems: (items: T[]) => void
  /** Replace pagination meta (for parent to set) */
  setPagination: (meta: PaginationMeta) => void
}

// ==================== Controller ====================

export const useDataTableState = <T extends TableRowItem = TableRowItem>(
  config: DataTableConfig = {}
) => {
  const toast = useToast()

  // ==================== Config ====================
  const defaultPageSize = config.defaultPageSize ?? DEFAULT_PAGE_SIZE
  const initialPage = config.initialPage ?? 1

  // ==================== Table State ====================
  const items = ref<T[]>([])
  const pagination = ref<PaginationMeta>({
    totalItems: 0,
    totalPages: 1,
    currentPage: initialPage,
    pageSize: defaultPageSize
  })

  // ==================== Sort State ====================
  const sort = ref<SortState | null>(
    config.defaultSort ?? null
  )
  const previousSort = ref<SortState | null>(null)

  // ==================== Selection State ====================
  const selectedKeys = ref<Set<string>>(new Set())

  // ==================== Loading / Error State ====================
  const loadingState = ref<'idle' | 'loading' | 'error'>('idle')
  const errorMessage = ref<string | null>(null)

  // ==================== Filters ====================
  const filters = ref<Record<string, unknown>>({})

  // ==================== Computed ====================

  const allVisibleSelected = computed(() => {
    if (items.value.length === 0) return false
    return items.value.every((item) => selectedKeys.value.has(item.id))
  })

  const someVisibleSelected = computed(() => {
    if (items.value.length === 0) return false
    const visibleSelected = items.value.filter((item) =>
      selectedKeys.value.has(item.id)
    )
    return visibleSelected.length > 0 && visibleSelected.length < items.value.length
  })

  const hasNextPage = computed(
    () => pagination.value.currentPage < pagination.value.totalPages
  )

  const hasPrevPage = computed(() => pagination.value.currentPage > 1)

  const showPagination = computed(
    () => pagination.value.totalItems > pagination.value.pageSize
  )

  const totalCountLabel = computed(() =>
    `${pagination.value.totalItems}件`
  )

  // ==================== Sort Helpers ====================

  const getNextSortOrder = (currentOrder: SortOrder): SortOrder => {
    if (currentOrder === null) return 'asc'
    if (currentOrder === 'asc') return 'desc'
    return null // Clear sort
  }

  // ==================== Actions ====================

  /**
   * Load data — called by consumer via controller ref.
   * The consumer's controller is responsible for calling the API and setting items/pagination.
   * This method is a hook for the consumer to plug into.
   */
  const loadData = async (): Promise<void> => {
    // Consumer overrides this via setItems/setPagination pattern
    // or by calling the use case directly from their controller
  }

  /**
   * Refresh — reload with current filters + sort + page.
   */
  const refresh = async (): Promise<void> => {
    await loadData()
  }

  /**
   * Handle column sort — cycles: null → asc → desc → null
   */
  const handleSort = (key: string): void => {
    // Save previous for revert on error
    previousSort.value = sort.value ? { ...sort.value } : null

    const currentOrder = sort.value?.key === key ? sort.value.order : null
    const nextOrder = getNextSortOrder(currentOrder)

    if (nextOrder === null) {
      sort.value = null
    } else {
      sort.value = { key, order: nextOrder }
    }
  }

  /**
   * Revert sort to previous state after API error
   */
  const revertSort = (): void => {
    sort.value = previousSort.value
    previousSort.value = null
  }

  // ==================== Pagination Actions ====================

  /**
   * Navigate to a specific page
   */
  const goToPage = (page: number): void => {
    if (page < 1 || page > pagination.value.totalPages) return
    pagination.value.currentPage = page
  }

  /**
   * Navigate to previous page
   */
  const goToPrevPage = (): void => {
    if (hasPrevPage.value) {
      pagination.value.currentPage -= 1
    }
  }

  /**
   * Navigate to next page
   */
  const goToNextPage = (): void => {
    if (hasNextPage.value) {
      pagination.value.currentPage += 1
    }
  }

  /**
   * Change page size and reset to page 1
   */
  const changePageSize = (size: number): void => {
    pagination.value.pageSize = size
    pagination.value.currentPage = 1
  }

  // ==================== Selection Actions ====================

  const toggleSelection = (key: string): void => {
    const newSet = new Set(selectedKeys.value)
    if (newSet.has(key)) {
      newSet.delete(key)
    } else {
      newSet.add(key)
    }
    selectedKeys.value = newSet
  }

  const selectAllVisible = (): void => {
    const newSet = new Set(selectedKeys.value)
    items.value.forEach((item) => newSet.add(item.id))
    selectedKeys.value = newSet
  }

  const deselectAllVisible = (): void => {
    const newSet = new Set(selectedKeys.value)
    items.value.forEach((item) => newSet.delete(item.id))
    selectedKeys.value = newSet
  }

  const toggleAllVisible = (): void => {
    if (allVisibleSelected.value) {
      deselectAllVisible()
    } else {
      selectAllVisible()
    }
  }

  const clearSelection = (): void => {
    selectedKeys.value = new Set()
  }

  // ==================== State Setters ====================

  const setFilters = (newFilters: Record<string, unknown>): void => {
    filters.value = newFilters
    pagination.value.currentPage = 1
  }

  const setItems = (newItems: T[]): void => {
    items.value = newItems
  }

  const setPagination = (meta: PaginationMeta): void => {
    pagination.value = meta
  }

  // ==================== Return ====================

  return {
    // State
    items,
    pagination,
    sort,
    previousSort,
    selectedKeys,
    loadingState,
    errorMessage,
    filters,

    // Computed (expose for consumer convenience)
    allVisibleSelected,
    someVisibleSelected,
    hasNextPage,
    hasPrevPage,
    showPagination,
    totalCountLabel,

    // Actions
    loadData,
    refresh,
    handleSort,
    revertSort,
    goToPage,
    goToPrevPage,
    goToNextPage,
    changePageSize,
    toggleSelection,
    selectAllVisible,
    deselectAllVisible,
    toggleAllVisible,
    clearSelection,
    setFilters,
    setItems,
    setPagination
  }
}
