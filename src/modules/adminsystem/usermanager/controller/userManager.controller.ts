import { computed, ref } from 'vue'
import {
  DEFAULT_FILTERS,
  USER_TABLE_HEADERS,
  MOCK_USERS,
  ROLE_LABELS,
  STATUS_LABELS,
  DEPT_LABELS,
  ROLE_OPTIONS,
  STATUS_OPTIONS,
  DEPT_OPTIONS,
  deepClone
} from '../consts/userManager.constants'
import type {
  UpsertMode,
  UserRow,
  UserSearchFilters,
  UserRoleCode,
  UserStatus,
  DepartmentCode
} from '../entities/userManager.entities'

export const useUserManagerController = () => {
  // --- State ---
  const users = ref<UserRow[]>(deepClone(MOCK_USERS))
  const filters = ref<UserSearchFilters>(deepClone(DEFAULT_FILTERS))

  const showUpsert = ref(false)
  const upsertMode = ref<UpsertMode>('create')
  const selectedUser = ref<UserRow | null>(null)

  const showDeactivate = ref(false)
  const deactivating = ref<UserRow | null>(null)

  const showBulkImport = ref(false)

  const snackbar = ref(false)
  const snackbarText = ref('')

  // --- Computed Options ---
  const roleOptionsWithAll = computed(() => [{ title: 'すべて', value: 'ALL' }, ...ROLE_OPTIONS])
  const statusOptions = computed(() => STATUS_OPTIONS)
  const deptOptions = computed(() => DEPT_OPTIONS)

  // --- Computed Data ---
  const filteredUsers = computed(() => {
    const f = filters.value
    return users.value.filter((u) => {
      const byName = !f.name || u.nameJa.includes(f.name) || u.nameKana.includes(f.name)
      const byEmail = !f.email || u.email.includes(f.email)
      const byDept = f.department === 'ALL' || u.department === f.department
      const byRole = f.role === 'ALL' || u.roles.includes(f.role as any)
      const byStatus = f.status === 'ALL' || u.status === f.status
      return byName && byEmail && byDept && byRole && byStatus
    })
  })

  // --- Helpers ---
  const roleLabel = (r: UserRoleCode) => ROLE_LABELS[r] ?? r
  const statusLabel = (s: UserStatus) => STATUS_LABELS[s] ?? s
  const deptLabel = (d: DepartmentCode) => DEPT_LABELS[d] ?? d
  const rowOf = (it: any) => (it?.raw ?? it) as UserRow

  const formatDateTime = (iso?: string | null) => {
    if (!iso) return '—'
    const d = new Date(iso)
    if (Number.isNaN(d.getTime())) return iso
    const yyyy = d.getFullYear()
    const mm = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    const hh = String(d.getHours()).padStart(2, '0')
    const mi = String(d.getMinutes()).padStart(2, '0')
    return `${yyyy}-${mm}-${dd} ${hh}:${mi}`
  }

  const toast = (msg: string) => {
    snackbarText.value = msg
    snackbar.value = true
  }

  // --- Actions ---
  const resetFilters = () => {
    filters.value = deepClone(DEFAULT_FILTERS)
  }

  const openCreate = () => {
    upsertMode.value = 'create'
    selectedUser.value = null
    showUpsert.value = true
  }

  const openEdit = (row: UserRow) => {
    upsertMode.value = 'edit'
    selectedUser.value = deepClone(row)
    showUpsert.value = true
  }

  const onSavedUser = (payload: UserRow) => {
    if (upsertMode.value === 'create') {
      const exists = users.value.some((x) => x.userId === payload.userId)
      if (exists) {
        toast('同じUser IDが既に存在します。')
        return
      }
      users.value = [payload, ...users.value]
      toast('作成しました。')
    } else {
      users.value = users.value.map((x) => (x.userId === payload.userId ? payload : x))
      toast('保存しました。')
    }
  }

  const openDeactivate = (row: UserRow) => {
    deactivating.value = row
    showDeactivate.value = true
  }

  const confirmDeactivate = () => {
    if (!deactivating.value) return
    const id = deactivating.value.userId
    users.value = users.value.map((x) => (x.userId === id ? { ...x, status: 'INACTIVE' } : x))
    showDeactivate.value = false
    toast('無効化しました。')
  }

  const openBulkImport = () => (showBulkImport.value = true)

  const onImportedUsers = (imported: UserRow[]) => {
    const map = new Map(users.value.map((u) => [u.userId, u]))
    imported.forEach((u) => {
      map.set(u.userId, u)
    })
    users.value = Array.from(map.values())
    toast('CSVインポート完了（仮）')
  }

  return {
    // State
    filters,
    showUpsert,
    upsertMode,
    selectedUser,
    showDeactivate,
    deactivating,
    showBulkImport,
    snackbar,
    snackbarText,

    // Constants
    headers: USER_TABLE_HEADERS,
    roleOptionsWithAll,
    statusOptions,
    deptOptions,

    // Computed
    filteredUsers,

    // Helpers
    roleLabel,
    statusLabel,
    deptLabel,
    rowOf,
    formatDateTime,

    // Methods
    resetFilters,
    openCreate,
    openEdit,
    onSavedUser,
    openDeactivate,
    confirmDeactivate,
    openBulkImport,
    onImportedUsers
  }
}
