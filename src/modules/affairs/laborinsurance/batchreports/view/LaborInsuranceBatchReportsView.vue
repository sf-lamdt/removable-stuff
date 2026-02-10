<template>
  <div class="ui-053">
    <div class="d-flex align-center justify-space-between mb-4">
      <h1 class="text-h5 font-weight-bold">一括報告生成</h1>
      <v-btn variant="outlined" prepend-icon="mdi-arrow-left" @click="goBack"> 戻る </v-btn>
    </div>

    <!-- Filter -->
    <v-card elevation="2" class="mb-4">
      <v-card-title class="text-subtitle-1 font-weight-bold">Filter</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="12" md="2">
            <v-text-field
              v-model="filters.dateFrom"
              type="date"
              label="期間"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>
          <v-col cols="12" md="2" class="d-flex align-end">
            <v-text-field
              v-model="filters.dateTo"
              type="date"
              label="～"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>
          <v-col cols="12" md="2">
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
          <v-col cols="12" md="2">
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
          <v-col cols="12" md="2">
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
          <v-col cols="12" md="2">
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
          <v-col cols="12" md="12" class="d-flex justify-end">
            <v-btn color="black" prepend-icon="mdi-magnify" @click="handleSearch"> 検索 </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Project List -->
    <v-card elevation="2" class="mb-4">
      <v-card-title
        class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
      >
        <div class="d-flex align-center ga-2">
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
          @click:row="handleRowClick"
          hover
        >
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

    <!-- Batch Action -->
    <v-card elevation="2">
      <v-card-text class="d-flex justify-end">
        <v-btn
          color="black"
          prepend-icon="mdi-file-document-multiple"
          :disabled="selectedCodes.length === 0"
          @click="openFormat"
        >
          一括報告生成
        </v-btn>
      </v-card-text>
    </v-card>

    <BatchFormatModal v-model="showFormat" @confirm="generateExcel" />

    <!-- Project Overview Dialog -->
    <ProjectOverviewDialog
      v-model="showProjectOverview"
      :project="selectedProject"
      @view-detail="handleViewDetail"
    />

    <v-snackbar v-model="snackbar" :timeout="2500">{{ snackText }}</v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BatchFormatModal from './components/BatchFormatModal.vue'
import ProjectOverviewDialog from '@/modules/project/list/view/components/ProjectOverviewDialog.vue'
import { useBatchController } from '../controller/batchReport.controller'
import type { ProjectItem } from '@/modules/project/list/entities/entities'
import { useRouter } from 'vue-router'

const router = useRouter()

const {
  filters,
  filtered,
  deptOptions,
  statusOptions,
  workContentTypeOptions,
  completionStatusOptions,
  headers,
  selectedCodes,
  allVisibleSelected,
  someVisibleSelected,
  showFormat,
  snackbar,
  snackText,
  toggleAllVisible,
  toggle,
  isSelected,
  rowOf,
  formatCurrency,
  statusLabel,
  statusColor,
  workContentTypeLabel,
  openFormat,
  generateExcel,
  goBack,
  handleSearch
} = useBatchController()

// Format period display
const formatPeriod = (from: string, to: string) => {
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return `${d.getMonth() + 1}/${d.getDate()}`
  }
  return `${formatDate(from)}～${formatDate(to)}`
}

// Project overview modal state
const showProjectOverview = ref(false)
const selectedProject = ref<ProjectItem | null>(null)

// Handle row click to open project overview
const handleRowClick = (item: any) => {
  const row = rowOf(item)
  // Convert the batch report row to ProjectItem format
  selectedProject.value = {
    code: row.code,
    name: row.name,
    customer: row.client || '',
    cm: '',
    salesPerson: '',
    period: formatPeriod(row.periodFrom, row.periodTo),
    contractAmount: row.contractAmount,
    status: row.projectStatus === 'COMPLETED' ? '完了' : '承認済',
    version: 'v1',
    taskCount: 0,
    raMethod: '自社実施',
    hazardCount: 0,
    raMeetingStatus: '未実施'
  } as ProjectItem
  showProjectOverview.value = true
}

// Handle view detail from modal
const handleViewDetail = (project: ProjectItem) => {
  router.push(`/project/detail/${project.code}`)
}
</script>

<style scoped lang="scss">
@use '@/assets/affairs/labor-insurance-batch-reports-view.scss';
</style>
