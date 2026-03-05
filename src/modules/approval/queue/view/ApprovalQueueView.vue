<script setup lang="ts">
/**
 * SC-04-01: Pending Approval List (formerly UI-030)
 * Main view component
 */
import { onMounted, ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import EmptyState from '@/common/components/EmptyState.vue'
import { useApprovalQueueController } from '../controller/controller'
import {
  PROJECT_APPROVAL_HEADERS,
  DELETE_APPROVAL_HEADERS,
  DEPARTMENT_OPTIONS,
  CONSTRUCTION_MANAGER_OPTIONS,
  DELETE_STAGE_LABELS
} from '../consts/queue.constants'
import { isAdmin, isApprover, hasRole, ROLES } from '@/common/utils/rolePermissions'

const route = useRoute()
const queueController = useApprovalQueueController()

const {
  activeTab,
  filteredProjectItems,
  filteredDeleteItems,
  filters,
  isLoading,
  canSeeProjectTab,
  canSeeDeleteTab,
  isSafetyOfficer: isSO,
  hasMultipleTabs
} = storeToRefs(queueController)
const {
  initialize,
  handleSearch,
  handleClear,
  handleProjectRowClick,
  handleDeleteRowClick,
  handleBack,
  setActiveTab
} = queueController

// Pagination state - must be declared before watch
const projectPage = ref(1)
const deletePage = ref(1)
const itemsPerPage = ref(10)

// Stage filter for Delete Approval tab
type StageFilter = 'all' | 'stage1' | 'stage2'
const activeStageFilter = ref<StageFilter>('all')

// Check user roles
const userIsAdmin = computed(() => isAdmin())
const userIsApprover = computed(() => isApprover())
const userIsSO = computed(() => hasRole(ROLES.SAFETY_OFFICER))

// Available stage filter buttons based on role
const availableStageFilters = computed(() => {
  if (userIsAdmin.value) {
    return [
      { key: 'all' as StageFilter, label: 'すべて' },
      { key: 'stage1' as StageFilter, label: 'Step 1: 承認者承認' },
      { key: 'stage2' as StageFilter, label: 'Step 2: 工事安全承認' }
    ]
  } else if (userIsApprover.value) {
    return [{ key: 'stage1' as StageFilter, label: 'Step 1: 承認者承認' }]
  } else if (userIsSO.value) {
    return [{ key: 'stage2' as StageFilter, label: 'Step 2: 工事安全承認' }]
  }
  return []
})

// Set default stage filter based on role
const initializeStageFilter = () => {
  if (userIsAdmin.value) {
    activeStageFilter.value = 'all'
  } else if (userIsApprover.value) {
    activeStageFilter.value = 'stage1'
  } else if (userIsSO.value) {
    activeStageFilter.value = 'stage2'
  }
}

// Filter delete items by stage
const stageFilteredDeleteItems = computed(() => {
  if (activeStageFilter.value === 'all') {
    return filteredDeleteItems.value
  } else if (activeStageFilter.value === 'stage1') {
    // Filter for Stage 1 (DELETE_WAITING_STAGE1)
    return filteredDeleteItems.value.filter((item) => item.status === 'DELETE_WAITING_STAGE1')
  } else if (activeStageFilter.value === 'stage2') {
    // Filter for Stage 2 (DELETE_WAITING_STAGE2)
    return filteredDeleteItems.value.filter((item) => item.status === 'DELETE_WAITING_STAGE2')
  }
  return filteredDeleteItems.value
})

// Handle stage filter change
const handleStageFilterChange = (stage: StageFilter) => {
  activeStageFilter.value = stage
  deletePage.value = 1 // Reset pagination
}

// Handle tab change - reset pagination (only allow valid tabs based on role)
const handleTabChange = (tab: number) => {
  // Validate tab access based on role
  if (tab === 0 && !canSeeProjectTab.value) return
  if (tab === 1 && !canSeeDeleteTab.value) return

  setActiveTab(tab)
  projectPage.value = 1
  deletePage.value = 1
}

// Watch route query to set initial tab
watch(
  () => route.query.tab,
  (tab) => {
    if (tab !== undefined) {
      const tabIndex = typeof tab === 'string' ? parseInt(tab, 10) : Number(tab)
      // Only set tab if user has permission
      if (!isNaN(tabIndex)) {
        if (tabIndex === 0 && canSeeProjectTab.value) {
          setActiveTab(0)
          projectPage.value = 1
          deletePage.value = 1
        } else if (tabIndex === 1 && canSeeDeleteTab.value) {
          setActiveTab(1)
          projectPage.value = 1
          deletePage.value = 1
        }
      }
    } else {
      // No tab in query, set default based on role
      if (isSO.value) {
        setActiveTab(1) // SO defaults to Delete tab
      } else if (canSeeProjectTab.value) {
        setActiveTab(0) // Others default to Project tab
      } else if (canSeeDeleteTab.value) {
        setActiveTab(1) // Fallback to Delete tab if Project not available
      }
    }
  },
  { immediate: true }
)

// Computed pagination for project items
const paginatedProjectItems = computed(() => {
  const start = (projectPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredProjectItems.value.slice(start, end)
})

const totalProjectPages = computed(() => {
  return Math.ceil(filteredProjectItems.value.length / itemsPerPage.value)
})

// Computed pagination for delete items (using stage-filtered items)
const paginatedDeleteItems = computed(() => {
  const start = (deletePage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return stageFilteredDeleteItems.value.slice(start, end)
})

const totalDeletePages = computed(() => {
  return Math.ceil(stageFilteredDeleteItems.value.length / itemsPerPage.value)
})

onMounted(() => {
  initializeStageFilter()
  void initialize()
})
</script>

<template>
  <div class="approval-queue-container">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <h1 class="text-h4 font-weight-bold">
        {{ userIsSO ? '削除承認待ち一覧' : '承認待工事一覧' }}
      </h1>
    </div>

    <!-- Section 1: Tabs (hidden if only 1 tab available) -->
    <v-card v-if="hasMultipleTabs" elevation="2" class="mb-4">
      <v-tabs v-model="activeTab" @update:model-value="handleTabChange" bg-color="grey-lighten-4">
        <v-tab v-if="canSeeProjectTab" :value="0">工事承認待ち</v-tab>
        <v-tab v-if="canSeeDeleteTab" :value="1">削除承認待ち</v-tab>
      </v-tabs>
    </v-card>

    <!-- Section 2: Filters (P-04-01: Approval Search) -->
    <v-card elevation="2" class="mb-4">
      <v-card-title class="bg-grey-lighten-2">
        <v-icon start>mdi-filter</v-icon>
        検索フィルター
      </v-card-title>
      <v-card-text class="pa-4">
        <v-row>
          <v-col cols="12" md="3">
            <v-text-field
              v-model="filters.projectCode"
              label="工事コード"
              variant="outlined"
              density="comfortable"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="3">
            <v-text-field
              v-model="filters.startDate"
              label="申請日 (FROM)"
              type="date"
              variant="outlined"
              density="comfortable"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="3">
            <v-text-field
              v-model="filters.endDate"
              label="申請日 (TO)"
              type="date"
              variant="outlined"
              density="comfortable"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="3">
            <v-autocomplete
              v-model="filters.department"
              :items="DEPARTMENT_OPTIONS"
              label="部署"
              variant="outlined"
              density="comfortable"
              clearable
              auto-select-first
              :menu-props="{ maxHeight: 200 }"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" md="3">
            <v-autocomplete
              v-model="filters.constructionManager"
              :items="CONSTRUCTION_MANAGER_OPTIONS"
              label="工事責任者"
              variant="outlined"
              density="comfortable"
              clearable
              auto-select-first
              :menu-props="{ maxHeight: 200 }"
            ></v-autocomplete>
          </v-col>
        </v-row>
        <div class="d-flex justify-end gap-2 mt-2">
          <v-btn color="black" variant="elevated" @click="handleSearch" class="text-none">
            🔍 検索
          </v-btn>
          <v-btn color="default" variant="outlined" @click="handleClear" class="text-none">
            クリア
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <!-- Tab 1: Project Approval Queue (工事承認待ち) - Approver/Admin only -->
    <v-card v-if="canSeeProjectTab && activeTab === 0" elevation="2">
      <v-card-title class="bg-primary text-white">
        <v-icon start>mdi-clipboard-check</v-icon>
        承認待ちプロジェクト ({{ filteredProjectItems.length }} 件)
      </v-card-title>
      <v-card-text class="pa-0">
        <!-- Data Table (P-08-06: Data Table) -->
        <v-data-table
          :headers="PROJECT_APPROVAL_HEADERS"
          :items="paginatedProjectItems"
          :items-per-page="itemsPerPage"
          :page="projectPage"
          hide-default-footer
          class="elevation-0"
          @click:row="(_event: Event, { item }: any) => handleProjectRowClick(item)"
        >
          <template v-slot:[`item.submittedDate`]="{ item }">
            {{ item.submittedDate.toLocaleDateString('ja-JP') }}
          </template>
          <template v-slot:[`item.actions`]="{ item }">
            <v-btn
              color="primary"
              variant="elevated"
              size="small"
              @click.stop="handleProjectRowClick(item)"
              class="text-none"
            >
              承認/却下
            </v-btn>
          </template>
        </v-data-table>

        <!-- Pagination -->
        <div class="d-flex justify-space-between align-center pa-4 border-t">
          <div class="text-body-2 text-grey">
            {{ filteredProjectItems.length }} 件中 {{ (projectPage - 1) * itemsPerPage + 1 }} -
            {{ Math.min(projectPage * itemsPerPage, filteredProjectItems.length) }} 件を表示
          </div>
          <div class="d-flex align-center gap-2">
            <v-btn
              icon="mdi-chevron-left"
              variant="text"
              size="small"
              :disabled="projectPage === 1"
              @click="projectPage--"
            ></v-btn>
            <span class="text-body-2">{{ projectPage }} / {{ totalProjectPages }}</span>
            <v-btn
              icon="mdi-chevron-right"
              variant="text"
              size="small"
              :disabled="projectPage >= totalProjectPages"
              @click="projectPage++"
            ></v-btn>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="filteredProjectItems.length === 0" class="pa-4">
          <EmptyState
            icon="mdi-check-circle-outline"
            message="承認待ちの工事はありません"
            description="すべての工事が処理されました"
          />
        </div>
      </v-card-text>
    </v-card>

    <!-- Tab 2: Delete Approval Queue (削除承認待ち) -->
    <v-card v-if="canSeeDeleteTab && (activeTab === 1 || !hasMultipleTabs)" elevation="2">
      <v-card-title class="bg-primary text-white">
        <v-icon start>mdi-delete-alert</v-icon>
        削除承認待ちプロジェクト ({{ stageFilteredDeleteItems.length }} 件)
      </v-card-title>
      <v-card-text class="pa-0">
        <!-- Stage Filter Buttons (v5.5) -->
        <div v-if="availableStageFilters.length > 0" class="pa-4 border-b">
          <div class="text-body-2 font-weight-medium mb-2">ステージ:</div>
          <div class="d-flex gap-2 flex-wrap">
            <v-btn
              v-for="filter in availableStageFilters"
              :key="filter.key"
              :color="activeStageFilter === filter.key ? 'primary' : 'grey'"
              :variant="activeStageFilter === filter.key ? 'elevated' : 'outlined'"
              @click="handleStageFilterChange(filter.key)"
              class="text-none"
              size="small"
            >
              {{ filter.label }}
            </v-btn>
          </div>
        </div>

        <!-- Data Table (P-08-06: Data Table) -->
        <v-data-table
          :headers="DELETE_APPROVAL_HEADERS"
          :items="paginatedDeleteItems"
          :items-per-page="itemsPerPage"
          :page="deletePage"
          hide-default-footer
          class="elevation-0"
          @click:row="(_event: Event, { item }: any) => handleDeleteRowClick(item)"
        >
          <template v-slot:[`item.status`]="{ item }">
            <v-chip color="warning" size="small" variant="flat">
              {{ DELETE_STAGE_LABELS[item.status] }}
            </v-chip>
          </template>
          <template v-slot:[`item.requestDate`]="{ item }">
            {{ item.requestDate.toLocaleDateString('ja-JP') }}
          </template>
          <template v-slot:[`item.actions`]="{ item }">
            <v-btn
              color="warning"
              variant="elevated"
              size="small"
              @click.stop="handleDeleteRowClick(item)"
              class="text-none"
            >
              承認/却下
            </v-btn>
          </template>
        </v-data-table>

        <!-- Pagination -->
        <div class="d-flex justify-space-between align-center pa-4 border-t">
          <div class="text-body-2 text-grey">
            {{ filteredDeleteItems.length }} 件中 {{ (deletePage - 1) * itemsPerPage + 1 }} -
            {{ Math.min(deletePage * itemsPerPage, filteredDeleteItems.length) }} 件を表示
          </div>
          <div class="d-flex align-center gap-2">
            <v-btn
              icon="mdi-chevron-left"
              variant="text"
              size="small"
              :disabled="deletePage === 1"
              @click="deletePage--"
            ></v-btn>
            <span class="text-body-2">{{ deletePage }} / {{ totalDeletePages }}</span>
            <v-btn
              icon="mdi-chevron-right"
              variant="text"
              size="small"
              :disabled="deletePage >= totalDeletePages"
              @click="deletePage++"
            ></v-btn>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="filteredDeleteItems.length === 0" class="pa-4">
          <EmptyState
            icon="mdi-delete-alert-outline"
            message="削除承認待ちの工事はありません"
            description="すべての削除申請が処理されました"
          />
        </div>
      </v-card-text>
    </v-card>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/approval/approval-queue.scss';
</style>
