<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { STORAGE_KEYS } from '@/common/const/constants'
import { canCreateProject, isGA } from '@/common/utils/rolePermissions'
import type { User } from '@/common/entities/user.entities'
import type {
  AffairsProjectItem,
  ApproverProjectItem,
  CMProjectItem,
  ProjectItem,
  SafetyProjectItem,
  SystemActivitiesItem,
  SummaryCard
} from '../../entities/entities'
import {
  ROLE_DASHBOARD_CONFIG,
  type DashboardRoleKey,
  type DashboardActionKey,
  type DashboardTableType,
  type TableConfig,
  type RoleDashboardConfig
} from '../../consts/dashboard.constants'
import AdminDashboardView from '@/modules/adminsystem/admindashboard/view/AdminDashboardView.vue'
import FilterManagementDialog from './FilterManagementDialog.vue'
import FilterEditDialog from './FilterEditDialog.vue'
import ProjectOverviewDialog from '@/modules/project/list/view/components/ProjectOverviewDialog.vue'
import type { SavedFilter } from './FilterManagementDialog.vue'

// Column visibility interface
interface ColumnVisibility {
  code: boolean
  name: boolean
  customer: boolean
  cm: boolean
  period: boolean
  status: boolean
  updatedAt: boolean
}

interface Props {
  role: DashboardRoleKey
  userName: string | null
  inputUserProjects: ProjectItem[]
  cmProjects: CMProjectItem[]
  approverProjects: ApproverProjectItem[]
  safetyProjects: SafetyProjectItem[]
  affairsProjects: AffairsProjectItem[]
  systemActivities: SystemActivitiesItem[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'action', actionKey: DashboardActionKey, item?: any): void
  (
    e: 'row-click',
    payload: {
      type: DashboardTableType
      item:
        | ProjectItem
        | CMProjectItem
        | ApproverProjectItem
        | SafetyProjectItem
        | AffairsProjectItem
        | SystemActivitiesItem
    }
  ): void
}>()

const router = useRouter()
const config = computed<RoleDashboardConfig>(() => ROLE_DASHBOARD_CONFIG[props.role])

// Get user from localStorage (fallback to props.userName if not available)
const currentUser = computed<User | null>(() => {
  const userStr = localStorage.getItem(STORAGE_KEYS.USER)
  if (!userStr) return null
  try {
    return JSON.parse(userStr) as User
  } catch {
    return null
  }
})

const displayUserName = computed(() => {
  // Prefer localStorage user, fallback to props
  return currentUser.value?.fullName || props.userName
})

// User permissions
const userCanCreate = computed(() => canCreateProject())
const userIsGA = computed(() => isGA())

// Handle create new project
const handleCreateNew = () => {
  emit('action', 'NEW_PROJECT' as DashboardActionKey)
}

const resolveItems = (table: TableConfig): any[] => {
  if (table.type === 'INPUT_USER') {
    return props.inputUserProjects as any[]
  }

  if (table.type === 'CM') {
    return props.cmProjects as any[]
  }

  if (table.type === 'APPROVER') {
    return props.approverProjects as any[]
  }

  if (table.type === 'SAFETY_OFFICER') {
    return props.safetyProjects as any[]
  }

  if (table.type === 'GENERAL_AFFAIRS') {
    return props.affairsProjects as any[]
  }

  if (table.type === 'ADMINISTRATOR') {
    return props.systemActivities as any[]
  }

  return []
}

type RowContext = {
  item:
    | ProjectItem
    | CMProjectItem
    | ApproverProjectItem
    | SafetyProjectItem
    | AffairsProjectItem
    | SystemActivitiesItem
}

const handleRowClick = (table: TableConfig, context: RowContext) => {
  console.log('handleRowClick', props.role, table.type)

  // Handle project row clicks for all project-related table types
  if (
    table.type === 'INPUT_USER' ||
    table.type === 'CM' ||
    table.type === 'APPROVER' ||
    table.type === 'SAFETY_OFFICER' ||
    table.type === 'GENERAL_AFFAIRS'
  ) {
    const projectItem = context.item as any

    // Show project overview dialog - convert to the format expected by the dialog
    selectedProjectForOverview.value = {
      code: projectItem.code || '',
      name: projectItem.name || '',
      customer: projectItem.customer || '-',
      period: projectItem.period || '-',
      status: projectItem.status || '',
      cm: projectItem.cm || '-',
      salesPerson: projectItem.salesPerson || '-',
      contractAmount: projectItem.contractAmount || '-',
      version: projectItem.version || 'v1',
      taskCount: projectItem.taskCount || 0,
      raMethod: projectItem.raMethod || '自社実施',
      hazardCount: projectItem.hazardCount || 0,
      raMeetingStatus: projectItem.raMeetingStatus || '未実施',
      manager: projectItem.manager || '-',
      updatedAt: projectItem.updatedAt || '-'
    }
    showOverviewDialog.value = true
    return
  }

  // For other table types (like ADMINISTRATOR), emit event to parent
  emit('row-click', { type: table.type, item: context.item })
}

// Handle view detail from overview dialog
const handleViewDetailFromDialog = (project: any) => {
  router.push({
    name: ROUTE_NAMES.UI_016,
    params: { projectCode: project.code },
    query: { from: 'dashboard' }
  })
}

// Handle approve/reject button click - navigate to UI_031
const handleApproveReject = (item: ApproverProjectItem | SafetyProjectItem) => {
  // Check if this is delete approval (削除申請中)
  const isDeleteApproval = item.status === '削除申請中'
  router.push({
    name: ROUTE_NAMES.UI_031,
    params: { projectCode: item.code },
    query: isDeleteApproval
      ? { action: 'deleteApproval', from: 'dashboard' }
      : { from: 'dashboard' }
  })
}

// Selected summary card filter state (v6.3: summary cards removed, keep for compatibility)
const selectedSummaryFilter = ref<string | null>(null)

const handleSummaryClick = (_item: SummaryCard) => {
  selectedSummaryFilter.value = null
}

const getRaStatusColor = (item: CMProjectItem) => {
  return item.raStatus === '完了' ? 'success' : 'warning'
}

// Filter Management State
const showFilterManagement = ref(false)
const showFilterEdit = ref(false)
const editingFilter = ref<SavedFilter | null>(null)
const isNewFilter = ref(false)

// Project Overview Dialog State
const showOverviewDialog = ref(false)
const selectedProjectForOverview = ref<any>(null)

// Customization state
const isRefreshing = ref(false)
const selectedFilterId = ref<string | null>(null)
// statusFilterForm: form value (user can edit)
const statusFilterForm = ref<string>('すべて')
// statusFilterApplied: applied value (only updated when search button is clicked)
const statusFilterApplied = ref<string>('すべて')
const showColumnMenu = ref(false)

// Default saved filters (matching specification)
const savedFilters = ref<SavedFilter[]>([
  {
    id: 'recent',
    name: '処理中の工事',
    isDefault: true,
    criteria: {}
  },
  {
    id: 'my_submitted',
    name: '自分の申請中',
    isDefault: false,
    criteria: {
      status: ['SUBMITTED', 'APPROVED'],
      cm: '自分のみ'
    }
  },
  {
    id: 'awaiting_approval',
    name: '承認待ち案件',
    isDefault: false,
    criteria: {
      status: ['SUBMITTED']
    }
  },
  {
    id: 'this_month',
    name: '今月の工事',
    isDefault: false,
    criteria: {
      startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
        .toISOString()
        .split('T')[0],
      endDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0)
        .toISOString()
        .split('T')[0]
    }
  }
])

// Column visibility state
const columnVisibility = ref<ColumnVisibility>({
  code: true,
  name: true,
  customer: true,
  cm: true,
  period: true,
  status: true,
  updatedAt: true
})

// Status options for filter
const statusOptions = [
  'すべて',
  '一時保存',
  '申請待ち中',
  '申請中',
  '承認済',
  '削除申請中',
  '完了',
  '削除済'
]

// Load saved filters from localStorage
const loadSavedFilters = () => {
  const stored = localStorage.getItem('dashboard_saved_filters')
  if (stored) {
    try {
      savedFilters.value = JSON.parse(stored)
      const defaultFilter = savedFilters.value.find((f) => f.isDefault)
      if (defaultFilter) {
        selectedFilterId.value = defaultFilter.id
      }
    } catch (e) {
      console.error('Failed to load saved filters:', e)
    }
  }
}

// Save filters to localStorage
const saveFilters = () => {
  localStorage.setItem('dashboard_saved_filters', JSON.stringify(savedFilters.value))
}

// Load column visibility from localStorage
const loadColumnVisibility = () => {
  const stored = localStorage.getItem('dashboard_column_visibility')
  if (stored) {
    try {
      columnVisibility.value = JSON.parse(stored)
    } catch (e) {
      console.error('Failed to load column visibility:', e)
    }
  }
}

// Save column visibility to localStorage
const saveColumnVisibility = () => {
  localStorage.setItem('dashboard_column_visibility', JSON.stringify(columnVisibility.value))
}

// Manual refresh
const handleRefresh = async () => {
  isRefreshing.value = true
  // Emit refresh action to parent
  emit('action', 'REFRESH_DASHBOARD' as DashboardActionKey)
  // Simulate refresh delay
  await new Promise((resolve) => setTimeout(resolve, 1000))
  isRefreshing.value = false
}

// Handle filter selection
const handleFilterChange = (filterId: string | null) => {
  selectedFilterId.value = filterId
  const filter = savedFilters.value.find((f) => f.id === filterId)
  if (filter) {
    // Apply filter settings
    if (filter.criteria.status) {
      // Map status array to single value for backward compatibility
      statusFilterForm.value = filter.criteria.status[0] || 'すべて'
      statusFilterApplied.value = filter.criteria.status[0] || 'すべて'
    }
    // Emit filter change
    emit('action', 'APPLY_FILTER' as DashboardActionKey, filter)
  }
}

// Perform search - apply status filter
const performStatusSearch = () => {
  statusFilterApplied.value = statusFilterForm.value
}

// Reset status filter
const resetStatusFilter = () => {
  statusFilterForm.value = 'すべて'
  statusFilterApplied.value = 'すべて'
}

// Filter Management Dialog Handlers
const handleOpenFilterManagement = () => {
  showFilterManagement.value = true
}

const handleEditFilter = (filter: SavedFilter) => {
  editingFilter.value = filter
  isNewFilter.value = false
  showFilterEdit.value = true
  showFilterManagement.value = false
}

const handleDeleteFilter = (filterId: string) => {
  savedFilters.value = savedFilters.value.filter((f) => f.id !== filterId)
  if (selectedFilterId.value === filterId) {
    const defaultFilter = savedFilters.value.find((f) => f.isDefault)
    selectedFilterId.value = defaultFilter?.id || null
  }
  saveFilters()
}

const handleSetDefaultFilter = (filterId: string) => {
  savedFilters.value.forEach((f) => {
    f.isDefault = f.id === filterId
  })
  selectedFilterId.value = filterId
  saveFilters()
}

const handleCreateFilter = () => {
  editingFilter.value = null
  isNewFilter.value = true
  showFilterEdit.value = true
  showFilterManagement.value = false
}

const handleSaveFilter = (filter: SavedFilter) => {
  if (isNewFilter.value) {
    savedFilters.value.push(filter)
  } else {
    const index = savedFilters.value.findIndex((f) => f.id === filter.id)
    if (index >= 0) {
      savedFilters.value[index] = filter
    }
  }
  saveFilters()
  showFilterEdit.value = false
  showFilterManagement.value = true
}

// Toggle column visibility
const toggleColumn = (column: keyof ColumnVisibility) => {
  columnVisibility.value[column] = !columnVisibility.value[column]
  saveColumnVisibility()
}

// Get visible headers for table
const getVisibleHeaders = (table: TableConfig) => {
  if (table.type !== 'INPUT_USER' && table.type !== 'CM') {
    return table.headers
  }
  return table.headers.filter((header) => {
    if (header.key === 'code') return columnVisibility.value.code
    if (header.key === 'name') return columnVisibility.value.name
    if (header.key === 'customer') return columnVisibility.value.customer
    if (header.key === 'cm') return columnVisibility.value.cm
    if (header.key === 'period') return columnVisibility.value.period
    if (header.key === 'status') return columnVisibility.value.status
    if (header.key === 'updatedAt') return columnVisibility.value.updatedAt
    return true
  })
}

// Status priority for "処理中の工事" (v6.3)
const STATUS_PRIORITY: Record<string, number> = {
  却下: 1,
  一時保存: 2,
  申請待ち中: 3,
  申請中: 4,
  削除申請中: 5,
  承認済: 6
}

const getAllowedStatusesForRole = (role: DashboardRoleKey): string[] | null => {
  switch (role) {
    case 'INPUT_USER':
    case 'CONSTRUCTION_MANAGER':
      return ['却下', '一時保存', '申請待ち中', '申請中', '削除申請中', '承認済']
    case 'APPROVER':
      return ['申請中', '削除申請中']
    case 'SAFETY_OFFICER':
      return ['申請中', '削除申請中', '承認済']
    case 'GENERAL_AFFAIRS':
      return ['承認済']
    case 'ADMINISTRATOR':
    default:
      return null // all statuses
  }
}

// Filter items by status and role-specific processing rules (v6.3)
const getFilteredItems = (table: TableConfig): any[] => {
  let items = resolveItems(table)

  // Apply status filter dropdown
  if (statusFilterApplied.value !== 'すべて') {
    items = items.filter((item) => {
      const projectItem = item as
        | ProjectItem
        | CMProjectItem
        | ApproverProjectItem
        | SafetyProjectItem
        | AffairsProjectItem
      return projectItem.status === statusFilterApplied.value
    })
  }

  // Apply role-specific processing status filter (v6.3)
  const allowed = getAllowedStatusesForRole(props.role)
  if (allowed) {
    items = items.filter((item) => {
      const projectItem = item as
        | ProjectItem
        | CMProjectItem
        | ApproverProjectItem
        | SafetyProjectItem
        | AffairsProjectItem
      return allowed.includes(projectItem.status)
    })
  }

  // Sort by priority order (top: 却下 → 一時保存 → 申請待ち中 → 申請中 → 削除申請中 → 承認済)
  items = items.slice().sort((a, b) => {
    const sa = (a as any).status as string
    const sb = (b as any).status as string
    const pa = STATUS_PRIORITY[sa] ?? 999
    const pb = STATUS_PRIORITY[sb] ?? 999
    if (pa !== pb) return pa - pb
    return 0
  })

  return items
}

// Navigate to advanced search
const navigateToAdvancedSearch = () => {
  router.push({ name: ROUTE_NAMES.UI_010 })
}

onMounted(() => {
  loadSavedFilters()
  loadColumnVisibility()
  const defaultFilter = savedFilters.value.find((f) => f.isDefault)
  if (defaultFilter) {
    selectedFilterId.value = defaultFilter.id
  }
})
</script>

<template>
  <div>
    <!-- Admin role uses dedicated AdminDashboardView (UI-060) -->
    <AdminDashboardView v-if="role === 'ADMINISTRATOR'" />

    <!-- Other roles use standard role dashboard -->
    <div v-else class="dashboard-container">
      <!-- Header -->
      <div class="d-flex justify-space-between align-center mb-4">
        <h1 class="text-h4 font-weight-bold">{{ config.headerTitle }}</h1>
        <div class="d-flex gap-2">
          <!-- Create New Project Button -->
          <v-btn
            v-if="userCanCreate && !userIsGA"
            color="black"
            variant="elevated"
            class="text-none"
            prepend-icon="mdi-plus"
            @click="handleCreateNew"
          >
            新規作成
          </v-btn>

          <!-- Copy Project Button -->
        </div>
      </div>

      <!-- Welcome -->
      <p
        v-if="displayUserName && role !== 'SAFETY_OFFICER' && role !== 'GENERAL_AFFAIRS'"
        class="text-h6 mb-6"
      >
        こんにちは、{{ displayUserName }}さん
      </p>
      <p
        v-if="displayUserName && (role === 'SAFETY_OFFICER' || role === 'GENERAL_AFFAIRS')"
        class="text-h6 mb-6"
      >
        こんにちは、{{ displayUserName }} さん
      </p>

      <!-- 処理中の工事一覧 (v6.3 - Summary cards removed) -->
      <section v-for="table in config.tables" :key="table.title" class="mb-8">
        <div class="d-flex justify-space-between align-center mb-4">
          <h2 class="text-h5 font-weight-bold">処理中の工事</h2>
          <div class="d-flex gap-2 align-center">
            <!-- New Project Button (v6.0: Moved from Quick Actions to header) -->

            <!-- Customization Toolbar (for INPUT_USER and CM tables showing Recent Projects) -->
            <template
              v-if="table.type === 'INPUT_USER' || table.type === 'CM' || table.type === 'APPROVER'"
            >
              <!-- Refresh Button -->
              <v-btn
                icon="mdi-refresh"
                variant="text"
                size="small"
                :loading="isRefreshing"
                @click="handleRefresh"
                title="更新"
              ></v-btn>

              <!-- Filter Selector Dropdown -->
              <v-menu>
                <template #activator="{ props: menuProps }">
                  <v-btn
                    v-bind="menuProps"
                    variant="text"
                    size="small"
                    class="text-none"
                    prepend-icon="mdi-filter"
                  >
                    フィルター:
                    <span class="ml-1">
                      {{ savedFilters.find((f) => f.id === selectedFilterId)?.name || 'すべて' }}
                    </span>
                    <v-icon end>mdi-menu-down</v-icon>
                  </v-btn>
                </template>
                <v-list>
                  <v-list-item
                    v-for="filter in savedFilters"
                    :key="filter.id"
                    :value="filter.id"
                    @click="handleFilterChange(filter.id)"
                  >
                    <template #prepend>
                      <v-radio
                        :model-value="selectedFilterId"
                        :value="filter.id"
                        @click.stop="handleFilterChange(filter.id)"
                      ></v-radio>
                    </template>
                    <v-list-item-title>
                      {{ filter.isDefault ? '●' : '○' }} {{ filter.name }}
                    </v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>

              <!-- Column Visibility Toggle -->
              <v-menu v-model="showColumnMenu">
                <template #activator="{ props: menuProps }">
                  <v-btn
                    v-bind="menuProps"
                    variant="text"
                    size="small"
                    class="text-none"
                    prepend-icon="mdi-view-column"
                  >
                    列選択
                  </v-btn>
                </template>
                <v-list>
                  <v-list-item
                    v-for="(visible, key) in columnVisibility"
                    :key="key"
                    @click="toggleColumn(key as keyof ColumnVisibility)"
                  >
                    <template #prepend>
                      <v-checkbox-btn
                        :model-value="visible"
                        @click.stop="toggleColumn(key as keyof ColumnVisibility)"
                      ></v-checkbox-btn>
                    </template>
                    <v-list-item-title>
                      {{
                        key === 'code'
                          ? '工事コード'
                          : key === 'name'
                            ? '工事名称'
                            : key === 'customer'
                              ? '客先'
                              : key === 'cm'
                                ? 'CM'
                                : key === 'period'
                                  ? '期間'
                                  : key === 'status'
                                    ? 'ステータス'
                                    : key === 'updatedAt'
                                      ? '更新日'
                                      : key
                      }}
                    </v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>

              <!-- Filter Management Button -->
              <v-btn
                icon="mdi-cog"
                variant="text"
                size="small"
                @click="handleOpenFilterManagement"
                title="フィルター管理"
              ></v-btn>
            </template>

            <!-- Status Filter Dropdown (for Recent Projects table) -->
            <template
              v-if="table.type === 'INPUT_USER' || table.type === 'CM' || table.type === 'APPROVER'"
            >
              <v-select
                v-model="statusFilterForm"
                :items="statusOptions"
                variant="outlined"
                density="compact"
                hide-details
                style="width: 150px"
                class="mr-2"
              ></v-select>
              <v-btn
                variant="outlined"
                size="small"
                prepend-icon="mdi-close"
                @click="resetStatusFilter"
                class="mr-1"
              >
                クリア
              </v-btn>
              <v-btn
                color="primary"
                variant="elevated"
                size="small"
                prepend-icon="mdi-magnify"
                @click="performStatusSearch"
                class="mr-2"
              >
                検索
              </v-btn>
            </template>
          </div>
        </div>
        <v-card elevation="2">
          <div class="scrollable-table-container">
            <v-data-table
              :headers="getVisibleHeaders(table)"
              :items="getFilteredItems(table)"
              :items-per-page="10"
              class="elevation-0"
              @click:row="(_event: Event, context: RowContext) => handleRowClick(table, context)"
            >
              <!-- Status slot: shared between normal tables and administrator -->
              <template v-slot:[`item.status`]="{ item }">
                <div v-if="table.type === 'ADMINISTRATOR'" class="d-flex align-center">
                  <span v-if="(item as SystemActivitiesItem).status">成功 ✓</span>
                  <span v-else class="text-error">失敗 ✗</span>
                </div>
                <v-chip
                  v-else
                  :color="
                    (item as ProjectItem | CMProjectItem | ApproverProjectItem | SafetyProjectItem)
                      .status === '承認済'
                      ? 'success'
                      : (
                            item as
                              | ProjectItem
                              | CMProjectItem
                              | ApproverProjectItem
                              | SafetyProjectItem
                          ).status === '申請中'
                        ? 'info'
                        : (
                              item as
                                | ProjectItem
                                | CMProjectItem
                                | ApproverProjectItem
                                | SafetyProjectItem
                            ).status === '却下'
                          ? 'error'
                          : (
                                item as
                                  | ProjectItem
                                  | CMProjectItem
                                  | ApproverProjectItem
                                  | SafetyProjectItem
                              ).status === '完了'
                            ? 'grey'
                            : 'warning'
                  "
                  size="small"
                  variant="flat"
                >
                  {{
                    (item as ProjectItem | CMProjectItem | ApproverProjectItem | SafetyProjectItem)
                      .status
                  }}
                </v-chip>
              </template>

              <!-- CM RA status -->
              <template v-if="table.type === 'CM'" v-slot:[`item.raStatus`]="{ item }">
                <v-chip
                  :color="getRaStatusColor(item as CMProjectItem)"
                  size="small"
                  variant="flat"
                >
                  {{ (item as CMProjectItem).raStatus }}
                </v-chip>
              </template>

              <!-- APPROVER priority -->
              <template v-if="table.type === 'APPROVER'" v-slot:[`item.priority`]="{ item }">
                <div class="d-flex align-center">
                  <span v-if="(item as ApproverProjectItem).priority === '高'" class="mr-1"
                    >🔴</span
                  >
                  <span v-else-if="(item as ApproverProjectItem).priority === '中'" class="mr-1"
                    >🟡</span
                  >
                  <span v-else class="mr-1">🟢</span>
                  <span>{{ (item as ApproverProjectItem).priority }}</span>
                </div>
              </template>

              <!-- Unified actions slot for all table types -->
              <template v-slot:[`item.actions`]="{ item }">
                <!-- INPUT_USER actions (PIC) -->
                <div v-if="table.type === 'INPUT_USER'" class="d-flex gap-1">
                  <!-- DRAFT: 編集, 削除 -->
                  <template v-if="(item as ProjectItem).status === '一時保存'">
                    <v-btn
                      size="small"
                      color="primary"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'EDIT_PROJECT' as DashboardActionKey, item)"
                    >
                      編集
                    </v-btn>
                    <v-btn
                      size="small"
                      color="error"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'DELETE_PROJECT' as DashboardActionKey, item)"
                    >
                      削除
                    </v-btn>
                  </template>
                  <!-- AWAITING_SUBMISSION: 編集, 削除申請, 申請 -->
                  <template v-else-if="(item as ProjectItem).status === '申請待ち中'">
                    <v-btn
                      size="small"
                      color="primary"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'EDIT_PROJECT' as DashboardActionKey, item)"
                    >
                      編集
                    </v-btn>
                    <v-btn
                      size="small"
                      color="warning"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'DELETE_REQUEST' as DashboardActionKey, item)"
                    >
                      削除申請
                    </v-btn>
                    <v-btn
                      size="small"
                      color="black"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'SUBMIT_PROJECT' as DashboardActionKey, item)"
                    >
                      申請
                    </v-btn>
                  </template>
                  <!-- SUBMITTED, COMPLETED, DELETED: View only (no actions) -->
                </div>

                <!-- APPROVER actions -->
                <div v-else-if="table.type === 'APPROVER'" class="d-flex gap-1">
                  <!-- SUBMITTED: 承認/却下 -->
                  <v-btn
                    v-if="(item as ApproverProjectItem).status === '申請中'"
                    size="small"
                    color="black"
                    variant="text"
                    class="text-none px-2"
                    @click.stop="handleApproveReject(item as ApproverProjectItem)"
                  >
                    承認/却下
                  </v-btn>
                  <!-- DELETE_WAITING: 承認/却下 (for authorized approvers) -->
                  <v-btn
                    v-if="(item as ApproverProjectItem).status === '削除申請中'"
                    size="small"
                    color="black"
                    variant="text"
                    class="text-none px-2"
                    @click.stop="handleApproveReject(item as ApproverProjectItem)"
                  >
                    承認/却下
                  </v-btn>
                  <!-- Other statuses: View only (no actions) -->
                </div>

                <!-- CM actions (Construction Manager) -->
                <div v-else-if="table.type === 'CM'" class="d-flex gap-1">
                  <!-- DRAFT: 編集, 削除 -->
                  <template v-if="(item as CMProjectItem).status === '一時保存'">
                    <v-btn
                      size="small"
                      color="primary"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'EDIT_PROJECT' as DashboardActionKey, item)"
                    >
                      編集
                    </v-btn>
                    <v-btn
                      size="small"
                      color="error"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'DELETE_PROJECT' as DashboardActionKey, item)"
                    >
                      削除
                    </v-btn>
                  </template>
                  <!-- AWAITING_SUBMISSION: 編集, 削除申請 -->
                  <template v-else-if="(item as CMProjectItem).status === '申請待ち中'">
                    <v-btn
                      size="small"
                      color="primary"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'EDIT_PROJECT' as DashboardActionKey, item)"
                    >
                      編集
                    </v-btn>
                    <v-btn
                      size="small"
                      color="warning"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'DELETE_REQUEST' as DashboardActionKey, item)"
                    >
                      削除申請
                    </v-btn>
                  </template>
                  <!-- APPROVED: 編集 (new version), 削除申請, 完了登録 -->
                  <template v-else-if="(item as CMProjectItem).status === '承認済'">
                    <v-btn
                      size="small"
                      color="primary"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'EDIT_PROJECT' as DashboardActionKey, item)"
                    >
                      編集
                    </v-btn>
                    <v-btn
                      size="small"
                      color="warning"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'DELETE_REQUEST' as DashboardActionKey, item)"
                    >
                      削除申請
                    </v-btn>
                    <v-btn
                      size="small"
                      color="success"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'COMPLETE_PROJECT' as DashboardActionKey, item)"
                    >
                      完了登録
                    </v-btn>
                  </template>
                  <!-- SUBMITTED, DELETE_WAITING, COMPLETED, DELETED: View only (no actions) -->
                </div>

                <!-- SAFETY_OFFICER actions - same as CM (for own created projects) -->
                <div v-else-if="table.type === 'SAFETY_OFFICER'" class="d-flex gap-1">
                  <!-- DRAFT: 編集, 削除 -->
                  <template v-if="(item as SafetyProjectItem).status === '一時保存'">
                    <v-btn
                      size="small"
                      color="primary"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'EDIT_PROJECT' as DashboardActionKey, item)"
                    >
                      編集
                    </v-btn>
                    <v-btn
                      size="small"
                      color="error"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'DELETE_PROJECT' as DashboardActionKey, item)"
                    >
                      削除
                    </v-btn>
                  </template>
                  <!-- AWAITING_SUBMISSION: 編集, 削除申請, 申請 -->
                  <template v-else-if="(item as SafetyProjectItem).status === '申請待ち中'">
                    <v-btn
                      size="small"
                      color="primary"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'EDIT_PROJECT' as DashboardActionKey, item)"
                    >
                      編集
                    </v-btn>
                    <v-btn
                      size="small"
                      color="warning"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'DELETE_REQUEST' as DashboardActionKey, item)"
                    >
                      削除申請
                    </v-btn>
                    <v-btn
                      size="small"
                      color="black"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'SUBMIT_PROJECT' as DashboardActionKey, item)"
                    >
                      申請
                    </v-btn>
                  </template>
                  <!-- APPROVED: 編集 (new version), 削除申請 -->
                  <template v-else-if="(item as SafetyProjectItem).status === '承認済'">
                    <v-btn
                      size="small"
                      color="primary"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'EDIT_PROJECT' as DashboardActionKey, item)"
                    >
                      編集
                    </v-btn>
                    <v-btn
                      size="small"
                      color="warning"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="emit('action', 'DELETE_REQUEST' as DashboardActionKey, item)"
                    >
                      削除申請
                    </v-btn>
                  </template>
                  <!-- DELETE_WAITING: 承認/却下 (Stage 2) -->
                  <template v-else-if="(item as SafetyProjectItem).status === '削除申請中'">
                    <v-btn
                      size="small"
                      color="black"
                      variant="text"
                      class="text-none px-2"
                      @click.stop="handleApproveReject(item as any)"
                    >
                      承認/却下
                    </v-btn>
                  </template>
                  <!-- SUBMITTED, COMPLETED, DELETED: View only (no actions) -->
                </div>

                <!-- GENERAL_AFFAIRS actions - 申請状況編集 for APPROVED only -->
                <div v-else-if="table.type === 'GENERAL_AFFAIRS'" class="d-flex gap-1">
                  <!-- 申請状況編集 - only for APPROVED project status -->
                  <v-btn
                    v-if="(item as AffairsProjectItem).status === '承認済'"
                    size="small"
                    color="primary"
                    variant="text"
                    class="text-none px-2"
                    @click.stop="
                      emit('action', 'EDIT_INSURANCE_STATUS' as DashboardActionKey, item)
                    "
                  >
                    申請状況編集
                  </v-btn>
                  <!-- Other statuses: View only (no actions) -->
                </div>
              </template>

              <!-- RAミーティング実施 column - All project-related table types -->
              <template
                v-if="
                  table.type === 'INPUT_USER' ||
                  table.type === 'CM' ||
                  table.type === 'APPROVER' ||
                  table.type === 'SAFETY_OFFICER' ||
                  table.type === 'GENERAL_AFFAIRS'
                "
                v-slot:[`item.raMeeting`]="{ item }"
              >
                <div class="d-flex align-center">
                  <span v-if="table.type === 'SAFETY_OFFICER'">
                    {{ (item as SafetyProjectItem).raMeeting }}
                  </span>
                  <span v-else>
                    {{ (item as any).raMeeting || (item as any).raMeetingStatus || '-' }}
                  </span>
                  <span
                    v-if="
                      ((item as any).raMeeting === '未実施' ||
                        (item as any).raMeetingStatus === '未実施') &&
                      table.type !== 'SAFETY_OFFICER'
                    "
                    class="ml-1"
                    >🔴</span
                  >
                  <span
                    v-else-if="
                      ((item as any).raMeeting === '実施済' ||
                        (item as any).raMeetingStatus === '実施済') &&
                      table.type !== 'SAFETY_OFFICER'
                    "
                    class="ml-1"
                    >🟢</span
                  >
                  <span
                    v-else-if="
                      table.type === 'SAFETY_OFFICER' &&
                      (item as SafetyProjectItem).raMeeting === '未実施'
                    "
                    class="ml-1"
                    >🔴</span
                  >
                  <span v-else-if="table.type === 'SAFETY_OFFICER'" class="ml-1">🟢</span>
                </div>
              </template>

              <template
                v-if="table.type === 'SAFETY_OFFICER'"
                v-slot:[`item.completionDate`]="{ item }"
              >
                <div>
                  {{ (item as SafetyProjectItem).completionDate }}
                  <span v-if="(item as SafetyProjectItem).isOverdue" class="text-error"
                    >(超過)</span
                  >
                </div>
              </template>

              <!-- GENERAL_AFFAIRS extra columns -->
              <template
                v-if="table.type === 'GENERAL_AFFAIRS'"
                v-slot:[`item.insuranceStatus`]="{ item }"
              >
                <div class="d-flex align-center">
                  <span>{{ (item as AffairsProjectItem).insuranceStatus }}</span>
                  <span
                    v-if="(item as AffairsProjectItem).insuranceStatus === '未申請'"
                    class="ml-1"
                    >🔴</span
                  >
                  <span
                    v-else-if="(item as AffairsProjectItem).insuranceStatus === '申請済'"
                    class="ml-1"
                    >🟡</span
                  >
                  <span v-else class="ml-1">✓</span>
                </div>
              </template>
            </v-data-table>
          </div>
        </v-card>
      </section>

      <!-- Filter Management Dialog -->
      <FilterManagementDialog
        v-model="showFilterManagement"
        :filters="savedFilters"
        @update:filters="savedFilters = $event"
        @edit-filter="handleEditFilter"
        @delete-filter="handleDeleteFilter"
        @set-default="handleSetDefaultFilter"
        @create-filter="handleCreateFilter"
      />

      <!-- Filter Edit Dialog -->
      <FilterEditDialog
        v-model="showFilterEdit"
        :filter="editingFilter"
        :is-new="isNewFilter"
        @save="handleSaveFilter"
      />

      <!-- Project Overview Dialog -->
      <ProjectOverviewDialog
        v-model="showOverviewDialog"
        :project="selectedProjectForOverview"
        @view-detail="handleViewDetailFromDialog"
      />
    </div>
  </div>
</template>
<style scoped lang="scss">
@use '@/assets/dashboard/role-dashboard.scss';
</style>
