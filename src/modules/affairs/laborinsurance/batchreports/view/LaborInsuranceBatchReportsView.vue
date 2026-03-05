<template>
  <div class="ui-053">
    <div class="mb-4">
      <h1 class="text-h5 font-weight-bold">一括報告生成</h1>
    </div>

    <!-- Filter -->
    <v-card elevation="2" class="mb-4">
      <v-card-text class="pa-4">
        <v-row class="align-center ga-2">
          <!-- Period From -->
          <v-col cols="auto">
            <v-text-field
              v-model="filters.dateFrom"
              type="date"
              label="期間"
              variant="outlined"
              density="comfortable"
              clearable
              style="width: 140px"
            />
          </v-col>

          <!-- Period To -->
          <v-col cols="auto" class="d-flex align-center">
            <span class="mx-2">～</span>
            <v-text-field
              v-model="filters.dateTo"
              type="date"
              variant="outlined"
              density="comfortable"
              clearable
              style="width: 140px"
            />
          </v-col>

          <!-- Department with Autocomplete -->
          <v-col cols="auto">
            <v-autocomplete
              v-model="filters.department"
              :items="deptOptions"
              item-title="title"
              item-value="value"
              label="部署"
              variant="outlined"
              density="comfortable"
              clearable
              prepend-inner-icon="mdi-magnify"
              style="width: 180px"
            />
          </v-col>

          <!-- Application Status -->
          <v-col cols="auto">
            <v-select
              v-model="filters.status"
              :items="statusOptions"
              item-title="title"
              item-value="value"
              label="申請状況"
              variant="outlined"
              density="comfortable"
              style="width: 140px"
            />
          </v-col>

          <!-- Labor Insurance Work Content -->
          <v-col cols="auto">
            <v-select
              v-model="filters.workContentType"
              :items="workContentTypeOptions"
              item-title="title"
              item-value="value"
              label="労災作業内容"
              variant="outlined"
              density="comfortable"
              style="width: 160px"
            />
          </v-col>

          <!-- Completion Status -->
          <v-col cols="auto">
            <v-select
              v-model="filters.completionStatus"
              :items="completionStatusOptions"
              item-title="title"
              item-value="value"
              label="完了登録"
              variant="outlined"
              density="comfortable"
              style="width: 140px"
            />
          </v-col>

          <!-- Search Button -->
          <v-col cols="auto">
            <v-btn color="black" prepend-icon="mdi-magnify" @click="handleSearch"> 検索 </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Select All Checkbox -->
    <div class="mb-3 d-flex align-center">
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

    <!-- Project List -->
    <v-card elevation="2" class="mb-4">
      <v-card-text class="pa-0">
        <v-data-table
          :headers="headers"
          :items="filtered"
          density="comfortable"
          class="elevation-0"
          :items-per-page="25"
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

          <template v-slot:[`item.code`]="{ item }">
            <span class="font-weight-medium">{{ rowOf(item).code }}</span>
          </template>

          <template v-slot:[`item.name`]="{ item }">
            <span>{{ rowOf(item).name }}</span>
          </template>

          <template v-slot:[`item.client`]="{ item }">
            <span>{{ rowOf(item).client }}</span>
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
      <v-card-text class="d-flex align-center justify-space-between pa-4">
        <v-chip size="small" variant="tonal" color="black">
          選択: {{ selectedCodes.length }}件
        </v-chip>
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
