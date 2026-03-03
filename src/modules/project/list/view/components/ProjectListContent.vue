<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { isApprover, canExportExcel, canCreateProject, isGA } from '@/common/utils/rolePermissions'
import type { ProjectItem, SearchFilters, TableHeader } from '../../entities/entities'
import type { SearchCondition } from '../../entities/search.entities'
import ConditionBuilderCard from './ConditionBuilderCard.vue'

interface Props {
  searchFilters: SearchFilters
  searchConditions: SearchCondition[]
  searchMode: 'simple' | 'advanced'
  tableHeaders: TableHeader[]
  customerOptions: string[]
  statusOptions: string[]
  divisionOptions: { title: string; value: string }[]
  departmentOptions: { title: string; value: string }[]
  sectionOptions: { title: string; value: string }[]
  filteredProjects: ProjectItem[]
  paginatedProjects: ProjectItem[]
  page: number
  itemsPerPage: number
  totalPages: number
  isLoading: boolean
  errorMessage: string | null
  isSelectionMode: boolean
  selectedProjectForCopy: ProjectItem | null
}

interface Emits {
  (e: 'update:searchFilters', value: SearchFilters): void
  (e: 'update:searchConditions', value: SearchCondition[]): void
  (e: 'update:searchMode', value: 'simple' | 'advanced'): void
  (e: 'update:page', value: number): void
  (e: 'update:itemsPerPage', value: number): void
  (e: 'search'): void
  (e: 'clear'): void
  (e: 'export'): void
  (e: 'back'): void
  (e: 'rowClick', project: ProjectItem): void
  (e: 'edit', project: ProjectItem): void
  (e: 'delete', project: ProjectItem): void
  (e: 'submit', project: ProjectItem): void
  (e: 'complete', project: ProjectItem): void
  (e: 'detail', project: ProjectItem, action?: string): void
  (e: 'getStatusColor', status: string): string
  (e: 'createNew'): void
  (e: 'enterSelectionMode'): void
  (e: 'cancelSelectionMode'): void
  (e: 'selectProjectForCopy', project: ProjectItem): void
  (e: 'copySelected'): void
  (e: 'copyProject', project: ProjectItem): void
  (e: 'canCopyProject', project: ProjectItem): boolean
  (e: 'getAvailableActions', project: ProjectItem): string[]
  (e: 'saveCurrentConditions'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const route = useRoute()

// Search UI state (v6.0): Mini / Open / Advanced
// v6.3: Default is Open
const filterState = ref<'mini' | 'open' | 'advanced'>('mini')
const isConditionBuilderExpanded = ref(false) // Advanced condition builder: expanded by user
const isAdvancedFiltersExpanded = ref(false) // Advanced filters (date range...): collapsed by default

// Saved filters (toolbar) - uses data created by controller's handleSaveCurrentConditions
interface SavedSearchFilter {
  id: string
  name: string
  filters: SearchFilters
  conditions: SearchCondition[]
  mode: 'simple' | 'advanced'
  createdAt?: string
}

const savedFilters = ref<SavedSearchFilter[]>([])
const selectedFilterId = ref<string | null>(null)

// Check if should highlight create button
const shouldHighlightCreate = computed(() => {
  const highlight = route.query.highlight
  return highlight === 'create'
})

// Local computed for v-model bindings
const localSearchFilters = computed({
  get: () => props.searchFilters,
  set: (value) => emit('update:searchFilters', value)
})

const isDepartmentDisabled = computed(() => localSearchFilters.value.division === 'ALL')
const isSectionDisabled = computed(() => localSearchFilters.value.department === 'ALL')

const miniStatus = computed<string>({
  get: () => {
    const v = localSearchFilters.value.status
    if (Array.isArray(v)) return v[0] ?? 'すべて'
    return v ?? 'すべて'
  },
  set: (value) => {
    localSearchFilters.value = {
      ...localSearchFilters.value,
      status: value
    }
  }
})

const localSearchConditions = computed({
  get: () => props.searchConditions,
  set: (value) => emit('update:searchConditions', value)
})

const localSearchMode = computed({
  get: () => props.searchMode,
  set: (value) => emit('update:searchMode', value)
})

const currentFilterLabel = computed(() => {
  const filter = savedFilters.value.find((f) => f.id === selectedFilterId.value)
  return filter?.name || 'すべて'
})

const loadSavedFilters = () => {
  try {
    const raw = localStorage.getItem('saved_search_filters')
    if (!raw) {
      savedFilters.value = []
      selectedFilterId.value = null
      return
    }
    const parsed = JSON.parse(raw) as SavedSearchFilter[]
    savedFilters.value = parsed
    const latest = parsed[parsed.length - 1]
    selectedFilterId.value = latest?.id ?? null
  } catch {
    savedFilters.value = []
    selectedFilterId.value = null
  }
}

const handleFilterSelect = (id: string) => {
  selectedFilterId.value = id
  const filter = savedFilters.value.find((f) => f.id === id)
  if (!filter) return

  emit('update:searchFilters', filter.filters)
  emit('update:searchConditions', filter.conditions ?? [])
  emit('update:searchMode', filter.mode ?? 'advanced')
  emit('search')
}

const handleOpenFilterManagement = () => {
  // Placeholder for future full filter management UI
  // Currently just informs user; actual management is handled via save button for conditions.
  alert('フィルター管理は今後のバージョンで実装予定です。')
}

onMounted(() => {
  loadSavedFilters()
})

const setFilterState = (state: 'mini' | 'open' | 'advanced') => {
  filterState.value = state
  if (state === 'advanced') {
    localSearchMode.value = 'advanced'
  } else {
    localSearchMode.value = 'simple'
    isConditionBuilderExpanded.value = false
    isAdvancedFiltersExpanded.value = false
  }
}

const isMini = computed(() => filterState.value === 'mini')

const toggleAdvancedFilters = () => {
  isAdvancedFiltersExpanded.value = !isAdvancedFiltersExpanded.value
  // When opening 詳細検索, switch to advanced mode so controller will generate conditions
  if (isAdvancedFiltersExpanded.value) {
    setFilterState('advanced')
  } else if (filterState.value === 'advanced') {
    setFilterState('open')
  }
}

const localPage = computed({
  get: () => props.page,
  set: (value) => emit('update:page', value)
})

// Items per page is not using v-model, we'll handle it via event
const handleItemsPerPageChange = (value: number) => {
  emit('update:itemsPerPage', value)
}

// Items per page options
const itemsPerPageOptions = [10, 25, 50, 100]

// Handle previous page
const handlePrevious = () => {
  if (localPage.value > 1) {
    emit('update:page', localPage.value - 1)
  }
}

// Handle next page
const handleNext = () => {
  if (localPage.value < props.totalPages) {
    emit('update:page', localPage.value + 1)
  }
}

// Check if current user is an approver
const userIsApprover = computed(() => {
  const result = isApprover()
  return result
})

// Check if current user can export Excel (SAFETY_OFFICER or ADMIN)
const userCanExport = computed(() => canExportExcel())

// Check if current user can create projects (PIC, CM, Approver, SO, Admin)
const userCanCreate = computed(() => canCreateProject())

// Check if current user is GA
const userIsGA = computed(() => isGA())

const managerOptions = computed(() => {
  const src = props.filteredProjects.length > 0 ? props.filteredProjects : props.paginatedProjects
  return Array.from(new Set(src.map((p) => p.manager).filter(Boolean))).sort()
})

const cpicOptions = computed(() => {
  const src = props.filteredProjects.length > 0 ? props.filteredProjects : props.paginatedProjects
  return Array.from(new Set(src.map((p) => p.cpic).filter(Boolean))) as string[]
})

// Handle create new project
const handleCreateNew = () => {
  emit('createNew')
}

// Handle radio button click (only in selection mode)
const handleRadioClick = (item: ProjectItem) => {
  emit('selectProjectForCopy', item)
}

// Handle row click
const handleRowClick = (_: Event, { item }: { item: ProjectItem }) => {
  if (props.isSelectionMode) {
    emit('selectProjectForCopy', item)
  } else {
    emit('rowClick', item)
  }
}

// Handle delete button click
const handleDeleteClick = (item: ProjectItem) => {
  if (item.status === '承認済' || item.status === '承認後' || item.status === '申請待ち中') {
    // Redirect to detail view (UI-018) for delete request
    emit('detail', item, 'deleteRequest')
  } else {
    // Direct delete for draft projects
    emit('delete', item)
  }
}

const getStatusColor = (status: string) => {
  // Emit to controller to get the color
  const colors: Record<string, string> = {
    承認済: 'success',
    承認後: 'success',
    申請中: 'info',
    却下: 'error',
    一時保存: 'warning'
  }
  return colors[status] ?? 'default'
}

// Check if project can be copied (reserved for future use)
// const canCopy = (project: ProjectItem): boolean => {
//   return emit('canCopyProject', project) as unknown as boolean
// }
</script>

<template>
  <div class="project-list-container">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <h1 class="text-h4 font-weight-bold">工事一覧</h1>
      <div class="d-flex gap-2">
        <!-- Create New Project Button -->
        <v-btn
          v-if="userCanCreate && !userIsGA"
          color="black"
          variant="elevated"
          class="text-none"
          :class="{ 'highlight-button': shouldHighlightCreate }"
          prepend-icon="mdi-plus"
          @click="handleCreateNew"
        >
          新規作成
        </v-btn>

        <!-- Copy Project Button -->
      </div>
    </div>

    <!-- Section 1: Search Filters (3-state v6.0) -->
    <section class="mb-6">
      <v-card elevation="2">
        <v-card-text class="pa-4">
          <!-- State 1: Mini -->
          <div v-if="isMini" class="d-flex align-center gap-2 flex-wrap">
            <v-icon>mdi-magnify</v-icon>
            <v-text-field
              v-model="localSearchFilters.projectCode"
              label="工事コード"
              variant="outlined"
              density="compact"
              hide-details
              style="max-width: 220px"
            ></v-text-field>
            <v-text-field
              v-model="localSearchFilters.projectName"
              label="工事名称"
              variant="outlined"
              density="compact"
              hide-details
              style="min-width: 260px"
            ></v-text-field>
            <v-select
              v-model="miniStatus"
              :items="statusOptions"
              label="ステータス"
              variant="outlined"
              density="compact"
              hide-details
              style="max-width: 220px"
            ></v-select>
            <v-btn color="black" variant="elevated" class="text-none" @click="emit('search')">
              検索
            </v-btn>
            <v-btn variant="text" class="text-none" @click="setFilterState('open')"> ▼ 詳細 </v-btn>
          </div>

          <!-- State 2/3: Open + Advanced -->
          <template v-else>
            <div class="d-flex justify-space-between align-center mb-4">
              <div class="d-flex align-center">
                <span class="text-h6 font-weight-bold ml-2">検索条件</span>
              </div>
              <v-btn variant="text" class="text-none" @click="setFilterState('mini')">
                ▲ 簡易
              </v-btn>
            </div>

            <!-- Open/Advanced common fields (org order) -->
            <v-row>
              <v-col cols="12" md="4">
                <v-select
                  v-model="localSearchFilters.division"
                  :items="divisionOptions"
                  label="本部"
                  variant="outlined"
                  density="compact"
                  hide-details
                ></v-select>
              </v-col>
              <v-col cols="12" md="4">
                <v-select
                  v-model="localSearchFilters.department"
                  :items="departmentOptions"
                  label="部"
                  variant="outlined"
                  density="compact"
                  hide-details
                  :disabled="isDepartmentDisabled"
                ></v-select>
              </v-col>
              <v-col cols="12" md="4">
                <v-select
                  v-model="localSearchFilters.section"
                  :items="sectionOptions"
                  label="課（室）"
                  variant="outlined"
                  density="compact"
                  hide-details
                  :disabled="isSectionDisabled"
                ></v-select>
              </v-col>
              <v-col cols="12" md="4">
                <v-select
                  v-model="localSearchFilters.manager"
                  :items="managerOptions"
                  label="工事責任者"
                  variant="outlined"
                  density="compact"
                  hide-details
                  clearable
                ></v-select>
              </v-col>
              <v-col cols="12" md="4">
                <v-select
                  v-model="localSearchFilters.cpic"
                  :items="cpicOptions"
                  label="工事担当者"
                  variant="outlined"
                  density="compact"
                  hide-details
                  clearable
                ></v-select>
              </v-col>

              <v-col cols="12" md="3"> </v-col>
              <v-col cols="12" md="3">
                <v-text-field
                  v-model="localSearchFilters.projectCode"
                  label="工事コード"
                  variant="outlined"
                  density="compact"
                  hide-details
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="3">
                <v-text-field
                  v-model="localSearchFilters.projectName"
                  label="工事名称"
                  variant="outlined"
                  density="compact"
                  hide-details
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="3">
                <v-select
                  v-model="localSearchFilters.customer"
                  :items="customerOptions"
                  label="客先"
                  variant="outlined"
                  density="compact"
                  hide-details
                ></v-select>
              </v-col>
              <v-col cols="12" md="3">
                <v-select
                  v-model="localSearchFilters.status"
                  :items="statusOptions"
                  label="ステータス"
                  variant="outlined"
                  density="compact"
                  hide-details
                  multiple
                  chips
                  clearable
                ></v-select>
              </v-col>
            </v-row>

            <!-- Advanced: extra filters (collapsible card, default closed) -->

            <!-- Action buttons: keep here when Advanced is NOT expanded -->
            <v-row v-if="!isAdvancedFiltersExpanded" class="mt-4">
              <v-col cols="12" class="d-flex gap-2 justify-end">
                <v-btn
                  color="grey"
                  variant="outlined"
                  @click="emit('saveCurrentConditions')"
                  class="text-none"
                >
                  現在の条件を保存
                </v-btn>
                <v-btn color="default" variant="outlined" @click="emit('clear')" class="text-none">
                  クリア
                </v-btn>
                <v-btn color="black" variant="elevated" @click="emit('search')" class="text-none">
                  検索
                </v-btn>
              </v-col>
            </v-row>
            <v-expand-transition>
              <div class="mt-4">
                <v-card elevation="1">
                  <v-card-title
                    class="d-flex justify-space-between align-center cursor-pointer"
                    @click="toggleAdvancedFilters"
                  >
                    <div class="d-flex align-center">
                      <v-icon :class="{ 'rotate-180': !isAdvancedFiltersExpanded }" class="mr-2">
                        mdi-chevron-down
                      </v-icon>
                      <span class="text-subtitle-1 font-weight-bold">詳細検索</span>
                    </div>
                  </v-card-title>

                  <v-expand-transition>
                    <div v-show="isAdvancedFiltersExpanded">
                      <v-card-text class="pt-0">
                        <div class="text-subtitle-2 font-weight-bold mb-3">期間指定</div>
                        <v-row>
                          <v-col cols="12" md="6">
                            <div class="d-flex align-center gap-2">
                              <v-text-field
                                v-model="localSearchFilters.workStartDateFrom"
                                label="工事開始日"
                                type="date"
                                variant="outlined"
                                density="compact"
                                hide-details
                                style="flex: 1"
                              ></v-text-field>
                              <span>〜</span>
                              <v-text-field
                                v-model="localSearchFilters.workStartDateTo"
                                label=""
                                type="date"
                                variant="outlined"
                                density="compact"
                                hide-details
                                style="flex: 1"
                              ></v-text-field>
                            </div>
                          </v-col>
                          <v-col cols="12" md="6">
                            <div class="d-flex align-center gap-2">
                              <v-text-field
                                v-model="localSearchFilters.workPeriodFrom"
                                label="工事期間"
                                type="date"
                                variant="outlined"
                                density="compact"
                                hide-details
                                style="flex: 1"
                              ></v-text-field>
                              <span>〜</span>
                              <v-text-field
                                v-model="localSearchFilters.workPeriodTo"
                                label=""
                                type="date"
                                variant="outlined"
                                density="compact"
                                hide-details
                                style="flex: 1"
                              ></v-text-field>
                            </div>
                          </v-col>
                          <v-col cols="12" md="6">
                            <div class="d-flex align-center gap-2">
                              <v-text-field
                                v-model="localSearchFilters.submittedDateStart"
                                label="申請日"
                                type="date"
                                variant="outlined"
                                density="compact"
                                hide-details
                                style="flex: 1"
                              ></v-text-field>
                              <span>〜</span>
                              <v-text-field
                                v-model="localSearchFilters.submittedDateEnd"
                                label=""
                                type="date"
                                variant="outlined"
                                density="compact"
                                hide-details
                                style="flex: 1"
                              ></v-text-field>
                            </div>
                          </v-col>
                        </v-row>
                      </v-card-text>

                      <!-- Advanced condition builder (AND/OR) - shown when 詳細検索 is expanded -->
                      <ConditionBuilderCard
                        v-if="isAdvancedFiltersExpanded"
                        v-model:conditions="localSearchConditions"
                        v-model:mode="localSearchMode"
                        :hide-header="true"
                        @search="emit('search')"
                        @clear="emit('clear')"
                      />
                    </div>
                  </v-expand-transition>
                </v-card>
                <v-row v-if="isAdvancedFiltersExpanded" class="mt-4">
                  <v-col cols="12" class="d-flex gap-2 justify-end">
                    <v-btn
                      color="grey"
                      variant="outlined"
                      @click="emit('saveCurrentConditions')"
                      class="text-none"
                    >
                      現在の条件を保存
                    </v-btn>
                    <v-btn
                      color="default"
                      variant="outlined"
                      @click="emit('clear')"
                      class="text-none"
                    >
                      クリア
                    </v-btn>
                    <v-btn
                      color="black"
                      variant="elevated"
                      @click="emit('search')"
                      class="text-none"
                    >
                      検索
                    </v-btn>
                  </v-col>
                </v-row>
              </div>
            </v-expand-transition>
          </template>
        </v-card-text>
      </v-card>
    </section>

    <!-- Section 3: Search Results -->
    <section>
      <div class="d-flex justify-space-between align-center mb-4">
        <div class="text-body-2">
          検索結果:
          <span class="font-weight-bold">{{ filteredProjects.length }}</span
          >件
        </div>

        <!-- Saved Filter Toolbar -->
        <div class="d-flex align-center mb-4 gap-4">
          <v-btn
            v-if="userCanExport"
            color="black"
            variant="elevated"
            @click="emit('export')"
            class="text-none mr-3"
          >
            📥 Excel出力
          </v-btn>
          <!-- Refresh (更新) -->
          <v-btn
            variant="outlined"
            size="small"
            class="text-none"
            prepend-icon="mdi-refresh"
            @click="emit('search')"
          >
            更新
          </v-btn>

          <!-- Filter selector (フィルター▼) -->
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
                  {{ currentFilterLabel }}
                </span>
                <v-icon end>mdi-menu-down</v-icon>
              </v-btn>
            </template>
            <v-list>
              <v-list-item
                v-for="filter in savedFilters"
                :key="filter.id"
                @click="handleFilterSelect(filter.id)"
              >
                <v-list-item-title>{{ filter.name }}</v-list-item-title>
              </v-list-item>
              <v-list-item v-if="!savedFilters.length">
                <v-list-item-title class="text-body-2 text-grey">
                  保存済みフィルターはありません
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>

          <!-- Filter management (⚙ フィルター管理) -->
          <v-btn
            variant="text"
            size="small"
            class="text-none"
            prepend-icon="mdi-cog"
            @click="handleOpenFilterManagement"
          >
            フィルター管理
          </v-btn>
        </div>
      </div>
      <v-card elevation="2">
        <div class="scrollable-table-container">
          <v-data-table
            :headers="
              isSelectionMode
                ? [{ title: '', key: 'select', sortable: false, width: 50 }, ...tableHeaders]
                : userIsGA
                  ? tableHeaders.filter((h) => h.key !== 'actions')
                  : tableHeaders
            "
            :items="paginatedProjects"
            :items-per-page="itemsPerPage"
            :page="localPage"
            :header-props="{
              'font-weight': 'bold'
            }"
            hide-default-footer
            class="elevation-0"
            @click:row="handleRowClick"
          >
            <!-- Selection column (radio buttons - only in selection mode) -->
            <template v-if="isSelectionMode" v-slot:[`item.select`]="{ item }">
              <input
                type="radio"
                name="project-copy-selection"
                :value="item.code"
                :checked="props.selectedProjectForCopy?.code === item.code"
                @change="handleRadioClick(item)"
                @click.stop
                style="cursor: pointer; width: 20px; height: 20px"
              />
            </template>
            <template v-slot:[`item.status`]="{ item }">
              <v-chip :color="getStatusColor(item.status)" size="small" variant="flat">
                {{ item.status }}
              </v-chip>
            </template>
            <template v-slot:[`item.raMeeting`]="{ item }">
              <div class="d-flex align-center">
                <span>{{ item.raMeetingStatus || '-' }}</span>
                <span v-if="item.raMeetingStatus === '未実施'" class="ml-1">🔴</span>
                <span v-else-if="item.raMeetingStatus === '実施済'" class="ml-1">🟢</span>
              </div>
            </template>
            <template v-slot:[`item.actions`]="{ item }">
              <!-- For Approvers: Show approval actions for DELETE_WAITING -->
              <template v-if="userIsApprover">
                <div class="d-flex gap-2">
                  <!-- DELETE_WAITING: 承認/却下 -->
                  <v-btn
                    v-if="item.status === '削除申請中'"
                    size="small"
                    color="black"
                    variant="text"
                    class="text-none"
                    @click.stop="emit('detail', item, 'approveDelete')"
                  >
                    承認/却下
                  </v-btn>
                  <!-- Other statuses: View only (no actions) -->
                </div>
              </template>

              <!-- For non-Approvers: Show actions based on status -->
              <template v-else>
                <div class="d-flex gap-2">
                  <!-- DRAFT: 編集, 削除 -->
                  <template v-if="item.status === '一時保存'">
                    <v-btn
                      size="small"
                      color="black"
                      variant="text"
                      class="text-none"
                      @click.stop="emit('edit', item)"
                    >
                      編集
                    </v-btn>
                    <v-btn
                      size="small"
                      color="error"
                      variant="text"
                      class="text-none"
                      @click.stop="emit('delete', item)"
                    >
                      削除
                    </v-btn>
                  </template>

                  <!-- AWAITING_SUBMISSION: 編集, 削除申請 -->
                  <template v-else-if="item.status === '申請待ち中'">
                    <v-btn
                      size="small"
                      color="black"
                      variant="text"
                      class="text-none"
                      @click.stop="emit('edit', item)"
                    >
                      編集
                    </v-btn>
                    <v-btn
                      size="small"
                      color="warning"
                      variant="text"
                      class="text-none"
                      @click.stop="handleDeleteClick(item)"
                    >
                      削除申請
                    </v-btn>
                  </template>

                  <!-- SUBMITTED: No actions -->
                  <template v-else-if="item.status === '申請中'">
                    <!-- No actions -->
                  </template>

                  <!-- APPROVED / 承認後: 編集, 完了登録, 削除申請 -->
                  <template v-else-if="item.status === '承認済' || item.status === '承認後'">
                    <v-btn
                      size="small"
                      color="black"
                      variant="text"
                      class="text-none"
                      @click.stop="emit('edit', item)"
                    >
                      編集
                    </v-btn>
                    <v-btn
                      size="small"
                      color="success"
                      variant="text"
                      class="text-none"
                      @click.stop="emit('complete', item)"
                    >
                      完了登録
                    </v-btn>
                    <v-btn
                      size="small"
                      color="warning"
                      variant="text"
                      class="text-none"
                      @click.stop="handleDeleteClick(item)"
                    >
                      削除申請
                    </v-btn>
                  </template>

                  <!-- COMPLETED: No actions -->
                  <template v-else-if="item.status === '完了'">
                    <!-- No actions -->
                  </template>

                  <!-- REJECTED: 編集, 削除 (can fix and resubmit) -->
                  <template v-else-if="item.status === '却下'">
                    <v-btn
                      size="small"
                      color="black"
                      variant="text"
                      class="text-none"
                      @click.stop="emit('edit', item)"
                    >
                      編集
                    </v-btn>
                    <v-btn
                      size="small"
                      color="error"
                      variant="text"
                      class="text-none"
                      @click.stop="emit('delete', item)"
                    >
                      削除
                    </v-btn>
                  </template>

                  <!-- DELETE_WAITING, DELETED: No actions -->
                </div>
              </template>
            </template>
          </v-data-table>
        </div>
        <div class="d-flex justify-space-between align-center pa-4 border-t">
          <!-- Pagination Controls -->
          <div class="d-flex align-center gap-2">
            <v-btn
              :disabled="localPage === 1"
              variant="text"
              size="small"
              @click="handlePrevious"
              class="text-none"
            >
              <v-icon start>mdi-chevron-left</v-icon>
              前
            </v-btn>
            <span class="text-body-2 mx-2">ページ {{ localPage }}/{{ totalPages }}</span>
            <v-btn
              :disabled="localPage >= totalPages"
              variant="text"
              size="small"
              @click="handleNext"
              class="text-none"
            >
              次
              <v-icon end>mdi-chevron-right</v-icon>
            </v-btn>
          </div>

          <!-- Items per page selector -->
          <div class="d-flex align-center gap-2">
            <span class="text-body-2">表示件数</span>
            <v-select
              :model-value="props.itemsPerPage"
              :items="itemsPerPageOptions"
              variant="outlined"
              density="compact"
              hide-details
              style="width: 80px"
              class="items-per-page-select"
              @update:model-value="handleItemsPerPageChange"
            ></v-select>
          </div>
        </div>
      </v-card>

      <!-- Selection Mode Bar (選択して複製モード時のみ表示) -->
      <v-card v-if="isSelectionMode" elevation="2" class="mt-4 pa-4">
        <div class="d-flex justify-space-between align-center">
          <div>
            <span class="text-body-1 font-weight-bold">選択中:</span>
            <span v-if="selectedProjectForCopy" class="text-body-1 ml-2">
              {{ selectedProjectForCopy.code }} {{ selectedProjectForCopy.name }}
            </span>
            <span v-else class="text-body-2 text-grey ml-2">工事を選択してください</span>
          </div>
          <div class="d-flex gap-2">
            <v-btn
              color="default"
              variant="outlined"
              @click="emit('cancelSelectionMode')"
              class="text-none"
            >
              キャンセル
            </v-btn>
            <v-btn
              color="black"
              variant="elevated"
              :disabled="!selectedProjectForCopy"
              @click="emit('copySelected')"
              class="text-none"
            >
              複製して作成
            </v-btn>
          </div>
        </div>
      </v-card>
    </section>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/project-list-content.scss';
</style>
