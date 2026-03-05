<template>
  <div class="ui-050">
    <div class="d-flex align-center justify-space-between mb-4">
      <h1 class="text-h5 font-weight-bold">労災保険管理</h1>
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
    </div>

    <!-- Welcome -->
    <p v-if="userName" class="text-h6 mb-6">こんにちは、{{ userName }}さん</p>

    <!-- Fiscal Year Selector -->
    <v-card elevation="2" class="mb-4">
      <v-card-text>
        <div class="d-flex align-center ga-2">
          <span class="text-body-1 font-weight-medium">年度:</span>
          <v-select
            v-model="currentFiscalYear"
            :items="fiscalYearOptions"
            item-title="title"
            item-value="value"
            variant="outlined"
            density="comfortable"
            style="max-width: 250px"
            hide-details
          />
        </div>
      </v-card-text>
    </v-card>

    <!-- Quick Actions -->
    <!-- <v-card elevation="2" class="mb-4">
      <v-card-text>
        <div class="d-flex flex-wrap ga-2">
          <span class="text-body-1 font-weight-medium mr-2">Quick Actions:</span>
          <v-btn color="black" prepend-icon="mdi-magnify" @click="goSearch"> 労災保険検索 </v-btn>
          <v-btn variant="outlined" prepend-icon="mdi-account-multiple" @click="goExport">
            日付別工事人員一覧
          </v-btn>
        </div>
      </v-card-text>
    </v-card> -->

    <!-- Filter -->
    <v-card elevation="2" class="mb-4">
      <v-card-title class="text-subtitle-1 font-weight-bold">Filter</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="12" md="3">
            <v-select
              v-model="filters.department"
              :items="deptOptions"
              item-title="title"
              item-value="value"
              label="部署"
              variant="outlined"
              density="comfortable"
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="filters.status"
              :items="statusOptions"
              item-title="title"
              item-value="value"
              label="申請状況"
              variant="outlined"
              density="comfortable"
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="filters.workContentType"
              :items="workContentTypeOptions"
              item-title="title"
              item-value="value"
              label="労災作業内容"
              variant="outlined"
              density="comfortable"
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="filters.completionStatus"
              :items="completionStatusOptions"
              item-title="title"
              item-value="value"
              label="完了登録"
              variant="outlined"
              density="comfortable"
            />
          </v-col>
          <v-col cols="12" class="d-flex justify-end ga-2">
            <v-btn variant="outlined" prepend-icon="mdi-close" @click="resetFilters">クリア</v-btn>
            <v-btn
              color="primary"
              variant="elevated"
              prepend-icon="mdi-magnify"
              @click="performSearch"
            >
              検索
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Project List -->
    <v-card elevation="2" class="mb-4">
      <v-card-title
        class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
      >
        <span>工事一覧</span>
        <v-chip size="small" variant="tonal" color="black">
          選択: {{ selectedCodes.length }}件
        </v-chip>
      </v-card-title>
      <v-divider />
      <v-card-text>
        <v-data-table
          :headers="headers"
          :items="filtered"
          density="comfortable"
          class="elevation-0"
          :items-per-page="25"
          @click:row="onRowClick"
        >
          <template v-slot:[`header.select`]>
            <div
              class="d-flex align-center"
              style="min-width: 160px; white-space: nowrap"
              @click.stop
            >
              <v-checkbox
                density="compact"
                hide-details
                :model-value="allVisibleSelected"
                :indeterminate="someVisibleSelected && !allVisibleSelected"
                label="全選択"
                @update:modelValue="toggleAllVisible"
                class="ma-0 pa-0"
              />
            </div>
          </template>
          <template v-slot:[`item.select`]="{ item }">
            <v-checkbox-btn
              density="compact"
              :model-value="isSelected(rowOf(item).code)"
              @update:modelValue="toggle(rowOf(item).code)"
              @click.stop
            />
          </template>

          <template v-slot:[`item.contractAmount`]="{ item }">
            <span>{{ formatCurrency(rowOf(item).contractAmount) }}</span>
          </template>

          <template v-slot:[`item.period`]="{ item }">
            <span class="text-body-2">
              {{ formatPeriod(rowOf(item).periodFrom, rowOf(item).periodTo) }}
            </span>
          </template>

          <template v-slot:[`item.status`]="{ item }">
            <v-chip size="small" variant="tonal" :color="statusColor(rowOf(item).status)">
              {{ statusLabel(rowOf(item).status) }}
            </v-chip>
          </template>

          <template v-slot:[`item.workContentType`]="{ item }">
            <span>{{ workContentTypeLabel(rowOf(item).workContentType) }}</span>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>

    <!-- Batch Actions -->
    <v-card elevation="2">
      <v-card-text>
        <div class="d-flex ga-2">
          <v-btn
            color="black"
            prepend-icon="mdi-check-circle"
            :disabled="selectedCodes.length === 0"
            @click="handleSetApplied"
          >
            申請済に設定
          </v-btn>
          <v-btn
            variant="outlined"
            prepend-icon="mdi-undo"
            :disabled="selectedCodes.length === 0"
            @click="handleUnsetApplied"
          >
            未申請に戻す
          </v-btn>
          <v-btn
            color="black"
            prepend-icon="mdi-close-circle"
            :disabled="selectedCodes.length === 0"
            @click="handleSetExcluded"
          >
            対象外に設定
          </v-btn>
          <v-btn
            color="black"
            prepend-icon="mdi-file-document-multiple"
            :disabled="selectedCodes.length === 0"
            @click="handleGenerateBatch"
          >
            一括報告生成
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <v-snackbar v-model="snackbar" :timeout="2500">{{ snackText }}</v-snackbar>

    <!-- Project Overview Dialog -->
    <ProjectOverviewDialog
      v-model="showOverviewDialog"
      :project="selectedProjectForOverview"
      @view-detail="handleViewDetail"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { STORAGE_KEYS } from '@/common/const/constants'
import type { User } from '@/common/entities/user.entities'
import { useDashboardController } from '../controller/dashBoard.controller'
import ProjectOverviewDialog from '@/modules/project/list/view/components/ProjectOverviewDialog.vue'
import { canCreateProject, isGA } from '@/common/utils/rolePermissions'

const router = useRouter()

// Get user from localStorage
const currentUser = computed<User | null>(() => {
  const userStr = localStorage.getItem(STORAGE_KEYS.USER)
  if (!userStr) return null
  try {
    return JSON.parse(userStr) as User
  } catch {
    return null
  }
})

const userName = computed(() => currentUser.value?.fullName || null)

// v6.3: GA cannot create new projects
const userCanCreate = computed(() => canCreateProject())
const userIsGA = computed(() => isGA())

const {
  currentFiscalYear,
  fiscalYearOptions,
  filters,
  deptOptions,
  statusOptions,
  workContentTypeOptions,
  completionStatusOptions,
  filtered,
  headers,
  selectedCodes,
  allVisibleSelected,
  someVisibleSelected,
  toggle,
  toggleAllVisible,
  isSelected,
  rowOf,
  statusLabel,
  statusColor,
  workContentTypeLabel,
  formatCurrency,
  onRowClick,
  resetFilters,
  performSearch,
  handleSetApplied,
  handleUnsetApplied,
  handleSetExcluded,
  handleGenerateBatch,
  goSearch,
  goExport,
  snackbar,
  snackText,
  showOverviewDialog,
  selectedProjectForOverview,
  handleViewDetail
} = useDashboardController()

// Format period display
const formatPeriod = (from: string, to: string) => {
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return `${d.getMonth() + 1}/${d.getDate()}`
  }
  return `${formatDate(from)}～${formatDate(to)}`
}

// Handle create new project
const handleCreateNew = () => {
  router.push({ name: ROUTE_NAMES.UI_012 })
}
</script>

<style scoped lang="scss">
@use '@/assets/affairs/labor-insurance-dashboard-view.scss';
</style>
