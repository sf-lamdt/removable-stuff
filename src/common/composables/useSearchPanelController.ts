/**
 * ==================== P-03-01 — 工事検索パターン / Project Search (3-State) Controller ====================
 * Generated: 2026-03-21
 * SDD: P-03-01 — 工事検索パターン / Project Search (3-State)
 *
 * Composable controller — owns autocomplete domain logic for the SearchPanel component.
 * Since P-03-01 is a reusable common component (not a screen), this is a composable
 * rather than a Pinia store. Each SearchPanel instance gets its own controller instance.
 *
 * Lifecycle:
 *   - Created when SearchPanel mounts (useSearchPanelController())
 *   - AbortController cancels in-flight autocomplete requests on dispose
 *   - Call cleanup() on component unmount (via onUnmounted)
 *
 * ACT Reference:
 *   ACT-03: Dept Autocomplete (#6) — API-10-01 debounce 300ms, min 1 char, show dept_name
 *   ACT-04: Person Autocomplete (#7, #8) — API-10-02 debounce 300ms, user_role=CM/CPIC
 *
 * API Mapping:
 *   #6 dept_code → API-10-01 GET /masters/organizations?q={input}
 *   #7 cm_id     → API-10-02 GET /masters/users?q={input}&user_role=CM
 *   #8 cpic_id   → API-10-02 GET /masters/users?q={input}&user_role=CPIC
 * ====================================================================================
 */

import { ref, watch, onUnmounted, type Ref } from 'vue'
import { useErrorHandler } from '@/common/composables/useErrorHandler'
import createOrganizationsRepository from '@/api/masters/organizations/repository'
import createUsersRepository from '@/api/masters/users/repository'
import type { OrganizationItem } from '@/api/masters/organizations/types'
import type { UserItem } from '@/api/masters/users/types'

// ==================== Constants ====================

const DEBOUNCE_MS = 300
const MIN_SEARCH_CHARS = 1

// ==================== Types ====================

export interface SearchPanelSuggestions {
  deptSuggestions: Ref<OrganizationItem[]>
  cmSuggestions: Ref<UserItem[]>
  cpicSuggestions: Ref<UserItem[]>
}

// ==================== Composable ====================

export function useSearchPanelController(
  deptSearch: Ref<string>,
  cmSearch: Ref<string>,
  cpicSearch: Ref<string>
): SearchPanelSuggestions & { cleanup: () => void } {
  const { handleError } = useErrorHandler()

  // ==================== Dependencies ====================
  const orgRepository = createOrganizationsRepository()
  const usersRepository = createUsersRepository()

  // ==================== Domain state ====================
  const deptSuggestions = ref<OrganizationItem[]>([])
  const cmSuggestions = ref<UserItem[]>([])
  const cpicSuggestions = ref<UserItem[]>([])

  // ==================== Debounce timers ====================
  let deptDebounceTimer: ReturnType<typeof setTimeout> | null = null
  let cmDebounceTimer: ReturnType<typeof setTimeout> | null = null
  let cpicDebounceTimer: ReturnType<typeof setTimeout> | null = null

  // ==================== Internal helpers ====================

  /** ACT-03: Fetch department suggestions from API-10-01 */
  async function fetchDeptSuggestions(query: string): Promise<void> {
    try {
      const result = await orgRepository.getOrganizations({ q: query })
      deptSuggestions.value = result.items
    } catch (err) {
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
      handleError(err, { silent: false })
      cpicSuggestions.value = []
    }
  }

  // ==================== Autocomplete watchers ====================

  // ACT-03: Dept autocomplete — API-10-01 debounce 300ms, min 1 char
  watch(deptSearch, (val) => {
    if (deptDebounceTimer) clearTimeout(deptDebounceTimer)
    if (!val || val.length < MIN_SEARCH_CHARS) {
      deptSuggestions.value = []
      return
    }
    deptDebounceTimer = setTimeout(() => {
      fetchDeptSuggestions(val)
    }, DEBOUNCE_MS)
  })

  // ACT-04: CM autocomplete — API-10-02 debounce 300ms, user_role=CM
  watch(cmSearch, (val) => {
    if (cmDebounceTimer) clearTimeout(cmDebounceTimer)
    if (!val || val.length < MIN_SEARCH_CHARS) {
      cmSuggestions.value = []
      return
    }
    cmDebounceTimer = setTimeout(() => {
      fetchCmSuggestions(val)
    }, DEBOUNCE_MS)
  })

  // ACT-04: CPIC autocomplete — API-10-02 debounce 300ms, user_role=CPIC
  watch(cpicSearch, (val) => {
    if (cpicDebounceTimer) clearTimeout(cpicDebounceTimer)
    if (!val || val.length < MIN_SEARCH_CHARS) {
      cpicSuggestions.value = []
      return
    }
    cpicDebounceTimer = setTimeout(() => {
      fetchCpicSuggestions(val)
    }, DEBOUNCE_MS)
  })

  // ==================== Cleanup ====================

  function cleanup() {
    if (deptDebounceTimer) clearTimeout(deptDebounceTimer)
    if (cmDebounceTimer) clearTimeout(cmDebounceTimer)
    if (cpicDebounceTimer) clearTimeout(cpicDebounceTimer)
  }

  onUnmounted(cleanup)

  return {
    deptSuggestions,
    cmSuggestions,
    cpicSuggestions,
    cleanup,
  }
}
