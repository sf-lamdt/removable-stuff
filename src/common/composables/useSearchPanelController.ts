/**
 * ==================== P-03-01 — 工事検索パターン / Project Search (3-State) Controller ====================
 * Generated: 2026-03-21
 * SDD: P-03-01 — 工事検索パターン / Project Search (3-State)
 *
 * Composable controller — owns all domain state and handlers for the SearchPanel component.
 * Since P-03-01 is a reusable common component (not a screen), this is a composable
 * rather than a Pinia store. Each SearchPanel instance gets its own controller instance.
 *
 * Lifecycle:
 *   - Created when SearchPanel mounts (useSearchPanelController())
 *   - AbortController cancels in-flight autocomplete requests on dispose
 *   - Cleanup via onUnmounted (debounce timers + AbortController)
 *
 * ACT Reference:
 *   ACT-01: State Toggle (Mini ↔ Open) — expand/collapse, retain Mini values, clear Open-only on collapse
 *   ACT-02: State Toggle (Open ↔ Advanced) — show/hide date range panel, clear #10–#13 on collapse
 *   ACT-03: Dept Autocomplete (#6) — API-10-01 debounce 300ms, min 1 char, show dept_name
 *   ACT-04: Person Autocomplete (#7, #8) — API-10-02 debounce 300ms, user_role=CM/CPIC
 *   ACT-05: Search (#15) — emit search with non-empty params, FE post-filter for #12/#13
 *   ACT-06: Clear (#14) — reset all fields to default, retain current state
 *   ACT-07: Enter Key — trigger search on Enter in text fields (handled by template @keydown.enter)
 *
 * API Mapping:
 *   #6 dept_code → API-10-01 GET /masters/organizations?q={input}
 *   #7 cm_id     → API-10-02 GET /masters/users?q={input}&user_role=CM
 *   #8 cpic_id   → API-10-02 GET /masters/users?q={input}&user_role=CPIC
 * ====================================================================================
 */

import { ref, computed, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { useErrorHandler } from '@/common/composables/useErrorHandler'
import { useAbortController } from '@/common/composables/useAbortController'
import { isAuthError, isCancelledError } from '@/common/errors/error.types'
import createOrganizationsRepository from '@/api/masters/organizations/repository'
import createUsersRepository from '@/api/masters/users/repository'
import type { OrganizationItem } from '@/api/masters/organizations/types'
import type { UserItem } from '@/api/masters/users/types'

// ==================== Constants ====================

const DEBOUNCE_MS = 300
const MIN_SEARCH_CHARS = 1

// ==================== Types ====================

export interface SearchPanelProps {
  defaultState?: 'mini' | 'open'
  parentScreen?: string
  showDeletedStatus?: boolean
}

export interface SearchPanelEmit {
  (event: 'search', filters: Record<string, string>): void
  (event: 'clear'): void
  (event: 'saveCondition', filters: Record<string, string>): void
}

// ==================== Composable ====================

export function useSearchPanelController(
  props: SearchPanelProps,
  emit: SearchPanelEmit
) {
  const router = useRouter()
  const { handleError } = useErrorHandler()
  const { getSignal, abort } = useAbortController()

  // ==================== Dependencies ====================
  const orgRepository = createOrganizationsRepository()
  const usersRepository = createUsersRepository()

  // ==================== 1. Domain state ====================

  // State management (Mini / Open / Advanced)
  const currentState = ref<'mini' | 'open'>(props.defaultState ?? 'open')  // → toggle_state
  const isAdvancedOpen = ref(false)                                        // → toggle_advanced

  // Mini fields (#3–#5)
  const projectCode = ref('')                    // → project_code
  const projectName = ref('')                    // → project_name
  const selectedStatuses = ref<string[]>([])     // → status

  // Open fields (#6–#9)
  const deptCode = ref('')                       // → dept_code
  const cmId = ref('')                           // → cm_id
  const cpicId = ref('')                         // → cpic_id
  const customerName = ref('')                   // → customer_name

  // Advanced fields (#10–#13)
  const startDateFrom = ref('')                  // → start_date_from
  const startDateTo = ref('')                    // → start_date_to
  const periodFrom = ref('')                     // → period_from (FE post-filter only)
  const periodTo = ref('')                       // → period_to (FE post-filter only)

  // Status options per API Common v2.4 §9 — reactive to showDeletedStatus prop
  const statusOptions = computed(() => [
    { label: '一時保存中', value: 'DRAFT' },
    { label: '申請待ち中', value: 'AWAITING_SUBMISSION' },
    { label: '承認待ち中', value: 'SUBMITTED' },
    { label: '承認済', value: 'APPROVED' },
    { label: '削除申請中', value: 'DELETE_WAITING' },
    { label: '完了', value: 'COMPLETED' },
    ...(props.showDeletedStatus ? [{ label: '削除済', value: 'DELETED' }] : []),
  ])

  // Autocomplete suggestions
  const deptSuggestions = ref<OrganizationItem[]>([])
  const cmSuggestions = ref<UserItem[]>([])
  const cpicSuggestions = ref<UserItem[]>([])

  // ==================== 2. Internal helpers ====================

  // Debounce timers
  let deptDebounceTimer: ReturnType<typeof setTimeout> | null = null
  let cmDebounceTimer: ReturnType<typeof setTimeout> | null = null
  let cpicDebounceTimer: ReturnType<typeof setTimeout> | null = null

  /** ACT-03: Fetch department suggestions from API-10-01 */
  async function fetchDeptSuggestions(query: string): Promise<void> {
    console.log('Fetching dept suggestions for query:', query) // Debug log
    try {
      const result = await orgRepository.getOrganizations({ q: query })
      deptSuggestions.value = result.items
    } catch (err) {
      if (isCancelledError(err)) return
      if (isAuthError(err)) {
        router.push({ name: ROUTE_NAMES.SC_01_01 })
        return
      }
      handleError(err, { silent: false })
      deptSuggestions.value = []
    }
  }

  /** ACT-04: Fetch CM user suggestions from API-10-02 */
  async function fetchCmSuggestions(query: string): Promise<void> {
    try {
      const result = await usersRepository.searchUsers({ q: query, user_role: 'CM' })
      cmSuggestions.value = result.items
    } catch (err) {
      if (isCancelledError(err)) return
      if (isAuthError(err)) {
        router.push({ name: ROUTE_NAMES.SC_01_01 })
        return
      }
      handleError(err, { silent: false })
      cmSuggestions.value = []
    }
  }

  /** ACT-04: Fetch CPIC user suggestions from API-10-02 */
  async function fetchCpicSuggestions(query: string): Promise<void> {
    try {
      const result = await usersRepository.searchUsers({ q: query, user_role: 'CPIC' })
      cpicSuggestions.value = result.items
    } catch (err) {
      if (isCancelledError(err)) return
      if (isAuthError(err)) {
        router.push({ name: ROUTE_NAMES.SC_01_01 })
        return
      }
      handleError(err, { silent: false })
      cpicSuggestions.value = []
    }
  }

  /** Debounced handler factory — wraps a fetch function with debounce + min-char guard */
  function createDebouncedSearch(
    fetchFn: (query: string) => Promise<void>,
    clearFn: () => void,
    getTimer: () => ReturnType<typeof setTimeout> | null,
    setTimer: (t: ReturnType<typeof setTimeout> | null) => void
  ) {
    return (query: string): void => {
      const timer = getTimer()
      if (timer) clearTimeout(timer)
      if (!query || query.length < MIN_SEARCH_CHARS) {
        clearFn()
        return
      }
      setTimer(setTimeout(() => fetchFn(query), DEBOUNCE_MS))
    }
  }

  /** ACT-03: Dept search — @update:search handler, debounce 300ms, min 1 char */
  const onDeptSearch = createDebouncedSearch(
    fetchDeptSuggestions,
    () => { deptSuggestions.value = [] },
    () => deptDebounceTimer,
    (t) => { deptDebounceTimer = t }
  )

  /** ACT-04: CM search — @update:search handler, debounce 300ms, min 1 char */
  const onCmSearch = createDebouncedSearch(
    fetchCmSuggestions,
    () => { cmSuggestions.value = [] },
    () => cmDebounceTimer,
    (t) => { cmDebounceTimer = t }
  )

  /** ACT-04: CPIC search — @update:search handler, debounce 300ms, min 1 char */
  const onCpicSearch = createDebouncedSearch(
    fetchCpicSuggestions,
    () => { cpicSuggestions.value = [] },
    () => cpicDebounceTimer,
    (t) => { cpicDebounceTimer = t }
  )

  /** Clear advanced date range fields (#10–#13) */
  function clearAdvancedFields(): void {
    startDateFrom.value = ''
    startDateTo.value = ''
    periodFrom.value = ''
    periodTo.value = ''
  }

  /** Clear Open-only fields (#6–#9) */
  function clearOpenFields(): void {
    deptCode.value = ''
    cmId.value = ''
    cpicId.value = ''
    customerName.value = ''
  }

  /** Build search filter params from current form state (state-aware) */
  function buildSearchFilters(): Record<string, string> {
    const filters: Record<string, string> = {}

    // Mini fields (#3–#5) — always included
    if (projectCode.value) filters.q = projectCode.value
    if (projectName.value) filters.project_name = projectName.value
    if (selectedStatuses.value.length > 0) filters.status = selectedStatuses.value.join(',')

    // Open fields (#6–#9) — only in Open/Advanced state
    if (currentState.value !== 'mini') {
      if (deptCode.value) filters.dept_code = deptCode.value
      if (cmId.value) filters.cm_id = cmId.value
      if (cpicId.value) filters.cpic_id = cpicId.value
      if (customerName.value) filters.customer_name = customerName.value

      // Advanced fields (#10–#13) — only when Advanced panel is open
      if (isAdvancedOpen.value) {
        if (startDateFrom.value) filters.start_date_from = startDateFrom.value
        if (startDateTo.value) filters.start_date_to = startDateTo.value
        // #12/#13 are FE post-filter only — prefixed with _ for parent to handle
        if (periodFrom.value) filters._period_from = periodFrom.value
        if (periodTo.value) filters._period_to = periodTo.value
      }
    }

    return filters
  }

  /** Build all filter params regardless of current state (for save condition) */
  function buildAllFilters(): Record<string, string> {
    const filters: Record<string, string> = {}
    if (projectCode.value) filters.q = projectCode.value
    if (projectName.value) filters.project_name = projectName.value
    if (selectedStatuses.value.length > 0) filters.status = selectedStatuses.value.join(',')
    if (deptCode.value) filters.dept_code = deptCode.value
    if (cmId.value) filters.cm_id = cmId.value
    if (cpicId.value) filters.cpic_id = cpicId.value
    if (customerName.value) filters.customer_name = customerName.value
    if (startDateFrom.value) filters.start_date_from = startDateFrom.value
    if (startDateTo.value) filters.start_date_to = startDateTo.value
    if (periodFrom.value) filters._period_from = periodFrom.value
    if (periodTo.value) filters._period_to = periodTo.value
    return filters
  }

  // ==================== 3. Domain handlers ====================

  /** ACT-01: State Toggle (Mini ↔ Open) — clear Open-only fields on collapse */
  const onToggleState = (): void => {                                      // → toggle_state | toggle Mini ↔ Open | ACT-01
    if (currentState.value === 'mini') {
      // ACT-01-01: Mini → Open — retain #3–#5, show #6–#9
      currentState.value = 'open'
    } else {
      // ACT-01-02/03: Open/Advanced → Mini — clear #6–#13, retain #3–#5
      clearOpenFields()
      clearAdvancedFields()
      isAdvancedOpen.value = false
      currentState.value = 'mini'
    }
  }

  /** ACT-02: State Toggle (Open ↔ Advanced) — clear #10–#13 on collapse */
  const onToggleAdvanced = (): void => {                                   // → toggle_advanced | toggle Open ↔ Advanced | ACT-02
    if (isAdvancedOpen.value) {
      // ACT-02-02: Advanced → Open — clear #10–#13
      clearAdvancedFields()
    }
    isAdvancedOpen.value = !isAdvancedOpen.value
  }

  /** ACT-05: Search — emit search with non-empty filter params */
  const onSearch = (): void => {                                           // → btn_search | emit search with non-empty filter params | ACT-05
    emit('search', buildSearchFilters())
  }

  /** ACT-06: Clear — reset all fields to default, retain current state */
  const onClear = (): void => {                                            // → btn_clear | reset all fields to default, retain current state | ACT-06
    projectCode.value = ''
    projectName.value = ''
    selectedStatuses.value = []
    clearOpenFields()
    clearAdvancedFields()
    emit('clear')
  }

  /** Save Condition — emit current filters for saving (Figma extra — not in SDD) */
  const onSaveCondition = (): void => {                                    // → save_condition | emit current filters for saving | (Figma extra)
    emit('saveCondition', buildAllFilters())
  }

  // ==================== Cleanup ====================

  function cleanup(): void {
    if (deptDebounceTimer) clearTimeout(deptDebounceTimer)
    if (cmDebounceTimer) clearTimeout(cmDebounceTimer)
    if (cpicDebounceTimer) clearTimeout(cpicDebounceTimer)
    abort()
  }

  onUnmounted(cleanup)

  // ==================== Return public API ====================

  return {
    // State
    currentState,
    isAdvancedOpen,
    projectCode,
    projectName,
    selectedStatuses,
    deptCode,
    cmId,
    cpicId,
    customerName,
    startDateFrom,
    startDateTo,
    periodFrom,
    periodTo,
    statusOptions,
    deptSuggestions,
    cmSuggestions,
    cpicSuggestions,

    // Handlers
    onToggleState,
    onToggleAdvanced,
    onSearch,
    onClear,
    onSaveCondition,
    onDeptSearch,
    onCmSearch,
    onCpicSearch,

    // Lifecycle
    cleanup,
  }
}
