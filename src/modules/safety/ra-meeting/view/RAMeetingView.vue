<script setup lang="ts">
/**
 * SC-05-01: RA Meeting Management (formerly UI-041)
 * Main view component
 */
import { onMounted, computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useRAMeetingController } from '../controller/controller'
import ProjectOverviewDialog from '@/modules/project/list/view/components/ProjectOverviewDialog.vue'
import type { RAMeetingProject } from '../entities/entities'
import type { ProjectItem } from '@/modules/project/list/entities/entities'
import { ROUTE_NAMES } from '@/common/const/routes'
import {
  RA_MEETING_TABLE_HEADERS,
  DEPARTMENT_OPTIONS,
  CM_OPTIONS,
  STATUS_LABELS,
  STATUS_COLORS
} from '../consts/ra-meeting.constants'

const router = useRouter()
const raMeetingController = useRAMeetingController()

const { activeTab, filteredProjects, selectedProjects, filters, isLoading } =
  storeToRefs(raMeetingController)
const {
  initialize,
  handleTabChange,
  handleFilter,
  handleClearFilters,
  toggleProjectSelection,
  toggleSelectAll,
  handleMarkAsConducted,
  handleMarkAsNotConducted,
  handleBack
} = raMeetingController

// Dialog state
const showOverviewDialog = ref(false)
const selectedProject = ref<ProjectItem | null>(null)

// Convert RAMeetingProject to ProjectItem for dialog
const convertToProjectItem = (project: RAMeetingProject): ProjectItem => {
  return {
    code: project.code,
    name: project.name,
    customer: project.customer || project.branchOffice || '-', // v6.2: 客先
    manager: project.constructionManager,
    cm: project.constructionManager,
    period: project.meetingDate ? `開始日: ${project.meetingDate}` : '未設定',
    status: project.status === 'CONDUCTED' ? '承認済' : '申請待ち中',
    raMeetingStatus: project.status === 'CONDUCTED' ? '実施済' : '未実施',
    // Optional fields - can be undefined
    salesPerson: undefined,
    contractAmount: undefined,
    version: undefined,
    taskCount: undefined,
    raMethod: undefined,
    hazardCount: undefined
  }
}

// Handle project row click - open overview dialog
const handleProjectClick = (project: RAMeetingProject) => {
  selectedProject.value = convertToProjectItem(project)
  showOverviewDialog.value = true
}

// Handle view detail from dialog
const handleViewDetail = (project: ProjectItem) => {
  router.push({
    name: ROUTE_NAMES.UI_016, // Project Detail
    params: { projectCode: project.code }
  })
}

const allSelected = computed(() => {
  return (
    filteredProjects.value.length > 0 &&
    filteredProjects.value.every((p) => selectedProjects.value.includes(p.code))
  )
})

onMounted(() => {
  void initialize()
})
</script>

<template>
  <div class="ra-meeting-container">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <h1 class="text-h4 font-weight-bold">RAミーティング実施管理</h1>
      <!-- <v-btn color="default" variant="outlined" @click="handleBack" class="text-none">
        <v-icon start>mdi-arrow-left</v-icon>
        ダッシュボードに戻る
      </v-btn> -->
    </div>

    <!-- Section 1: Tabs -->
    <v-card elevation="2" class="mb-4">
      <v-tabs v-model="activeTab" bg-color="black" @update:model-value="handleTabChange">
        <v-tab value="NOT_CONDUCTED" class="text-none">
          <v-icon start>mdi-alert-circle</v-icon>
          未実施
        </v-tab>
        <v-tab value="CONDUCTED" class="text-none">
          <v-icon start>mdi-check-circle</v-icon>
          実施済
        </v-tab>
      </v-tabs>
    </v-card>

    <!-- Section 2: Filters (v6.2) -->
    <v-card elevation="2" class="mb-4">
      <v-card-title class="bg-grey-lighten-2">
        <v-icon start>mdi-filter</v-icon>
        検索フィルター
      </v-card-title>
      <v-card-text class="pa-4">
        <v-row>
          <!-- 工事コード (partial match) -->
          <v-col cols="12" md="3">
            <v-text-field
              v-model="filters.projectCode"
              label="工事コード"
              variant="outlined"
              density="comfortable"
              hint="部分一致検索"
              persistent-hint
            ></v-text-field>
          </v-col>
          <!-- 部署 (P-05-01: RA Meeting Search) -->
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
          <!-- 日付 (Date range: FROM ~ TO) -->
          <v-col cols="12" md="4">
            <div class="d-flex align-center gap-2">
              <span class="text-body-2 font-weight-medium">日付:</span>
              <v-text-field
                v-model="filters.startDate"
                label="FROM"
                type="date"
                variant="outlined"
                density="comfortable"
                hide-details
                style="flex: 1"
              ></v-text-field>
              <span class="text-body-2">~</span>
              <v-text-field
                v-model="filters.endDate"
                label="TO"
                type="date"
                variant="outlined"
                density="comfortable"
                hide-details
                style="flex: 1"
              ></v-text-field>
            </div>
          </v-col>
          <!-- 工事責任者 (CM - autocomplete) -->
          <v-col cols="12" md="3">
            <v-autocomplete
              v-model="filters.constructionManager"
              :items="CM_OPTIONS"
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
          <v-btn color="black" variant="elevated" @click="handleFilter" class="text-none">
            🔍 検索
          </v-btn>
          <v-btn color="default" variant="outlined" @click="handleClearFilters" class="text-none">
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

    <!-- Section 3 & 4: Projects Table + Batch Actions -->
    <v-card v-else elevation="2">
      <v-card-title
        :class="activeTab === 'NOT_CONDUCTED' ? 'bg-error text-white' : 'bg-success text-white'"
      >
        <v-icon start>{{
          activeTab === 'NOT_CONDUCTED' ? 'mdi-alert-circle' : 'mdi-check-circle'
        }}</v-icon>
        {{ STATUS_LABELS[activeTab] }} ({{ filteredProjects.length }} 件)
      </v-card-title>

      <!-- Batch Action Buttons -->
      <v-card-text class="pa-4 bg-grey-lighten-4">
        <div class="d-flex gap-2 align-center">
          <span class="text-body-2 font-weight-bold">選択: {{ selectedProjects.length }} 件</span>
          <v-btn
            v-if="activeTab === 'NOT_CONDUCTED'"
            color="black"
            variant="elevated"
            @click="handleMarkAsConducted"
            :disabled="selectedProjects.length === 0"
            class="text-none"
          >
            <v-icon start>mdi-check</v-icon>
            実施済に変更
          </v-btn>
          <v-btn
            v-if="activeTab === 'CONDUCTED'"
            color="grey"
            variant="elevated"
            @click="handleMarkAsNotConducted"
            :disabled="selectedProjects.length === 0"
            class="text-none"
          >
            <v-icon start>mdi-undo</v-icon>
            未実施に戻す
          </v-btn>
        </div>
      </v-card-text>

      <v-card-text class="pa-0">
        <v-table>
          <thead>
            <tr>
              <th style="width: 50px">
                <v-checkbox
                  :model-value="allSelected"
                  @update:model-value="(value: boolean | null) => toggleSelectAll(value ?? false)"
                  hide-details
                ></v-checkbox>
              </th>
              <th
                v-for="header in RA_MEETING_TABLE_HEADERS.slice(1)"
                :key="header.key"
                :style="{ width: header.width }"
              >
                {{ header.title }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="project in filteredProjects"
              :key="project.code"
              @click="handleProjectClick(project)"
              style="cursor: pointer"
            >
              <td @click.stop>
                <v-checkbox
                  :model-value="selectedProjects.includes(project.code)"
                  @update:model-value="() => toggleProjectSelection(project.code)"
                  hide-details
                ></v-checkbox>
              </td>
              <td class="font-weight-bold">{{ project.code }}</td>
              <td>{{ project.name }}</td>
              <td>{{ project.customer || project.branchOffice || '-' }}</td>
              <td>{{ project.constructionManager }}</td>
              <td>{{ project.department }}</td>
              <td>{{ project.submittedDate || '-' }}</td>
              <td>
                <v-chip :color="STATUS_COLORS[project.status]" size="small">
                  {{ STATUS_LABELS[project.status] }}
                </v-chip>
              </td>
            </tr>
            <tr v-if="filteredProjects.length === 0">
              <td :colspan="8" class="text-center pa-8 text-grey">
                該当するプロジェクトがありません
              </td>
            </tr>
          </tbody>
        </v-table>
      </v-card-text>
    </v-card>

    <!-- Project Overview Dialog -->
    <ProjectOverviewDialog
      v-model="showOverviewDialog"
      :project="selectedProject"
      @view-detail="handleViewDetail"
    />
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/safety/ra-meeting.scss';
</style>
