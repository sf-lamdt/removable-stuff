/** * Example Usage of ProjectSelectionDialog with Mock Data * This demonstrates how to use the
ProjectSelectionDialog component with mock data */

<script setup lang="ts">
import { ref, computed } from 'vue'
import ProjectSelectionDialog from './ProjectSelectionDialog.vue'
import { mockProjectService } from '../../mock'
import type { ProjectForCopy } from '../../entities/entities'

/**
 * Component state
 */
const showDialog = ref(false)
const selectedProject = ref<ProjectForCopy | null>(null)
const searchQuery = ref('')
const isLoading = ref(false)
const filterStatus = ref<string>('')

/**
 * Table headers configuration
 */
const headers = [
  { title: '工事コード', key: 'code', sortable: true },
  { title: '工事名称', key: 'name', sortable: true },
  { title: '客先', key: 'customer', sortable: true },
  { title: '工事責任者', key: 'manager', sortable: true },
  { title: '工期', key: 'period', sortable: false },
  { title: 'ステータス', key: 'status', sortable: true }
]

/**
 * Get filtered and searched projects
 */
const filteredProjects = computed(() => {
  let projects = mockProjectService.getAllProjects()

  // Filter by status if selected
  if (filterStatus.value) {
    projects = mockProjectService.getProjectsByStatus(filterStatus.value)
  }

  // Apply search query
  if (searchQuery.value) {
    projects = mockProjectService.searchProjects(searchQuery.value)
  }

  return projects
})

/**
 * Available status options
 */
const statusOptions = [
  { value: '', label: 'すべて' },
  { value: '一時保存', label: '一時保存' },
  { value: '申請中', label: '申請中' },
  { value: '承認済', label: '承認済' },
  { value: '完了', label: '完了' }
]

/**
 * Handle project selection
 */
const handleSelectProject = (project: ProjectForCopy) => {
  selectedProject.value = project
  console.log('Selected project:', project)
}

/**
 * Handle confirm action
 */
const handleConfirm = () => {
  if (selectedProject.value) {
    console.log('Confirmed project:', selectedProject.value)

    // Get detailed construction info if available
    const constructionDetail = mockProjectService.getConstructionDetail(selectedProject.value.code)
    if (constructionDetail) {
      console.log('Construction detail:', constructionDetail)
    }

    alert(`工事を複製します: ${selectedProject.value.name}`)
    handleCancel()
  }
}

/**
 * Handle cancel action
 */
const handleCancel = () => {
  showDialog.value = false
  selectedProject.value = null
  searchQuery.value = ''
}

/**
 * Open dialog - simulates async loading
 */
const openDialog = async () => {
  showDialog.value = true
  isLoading.value = true

  try {
    // Simulate loading data from API
    await mockProjectService.loadProjectsAsync(500)
  } finally {
    isLoading.value = false
  }
}

/**
 * Load only draft projects
 */
const loadDraftProjects = () => {
  filterStatus.value = '一時保存'
  openDialog()
}

/**
 * Get statistics
 */
const getStats = () => {
  const stats = mockProjectService.getStatistics()
  console.log('Project Statistics:', stats)
  alert(
    `総工事数: ${stats.total}\n下書き: ${stats.draftCount}\n客先数: ${stats.customers}\n責任者数: ${stats.managers}`
  )
}
</script>

<template>
  <v-container class="pa-6">
    <v-card>
      <v-card-title class="text-h5 bg-grey-lighten-4">
        📋 ProjectSelectionDialog デモ
      </v-card-title>

      <v-card-text class="pa-6">
        <!-- Info Section -->
        <v-alert type="info" variant="tonal" class="mb-6">
          <div class="text-body-2">
            <strong>機能:</strong>
            <ul class="mt-2">
              <li>工事一覧から複製元を選択</li>
              <li>下書き状態の工事を含む全てのデータを表示</li>
              <li>検索・フィルタ機能</li>
              <li>詳細情報の取得</li>
            </ul>
          </div>
        </v-alert>

        <!-- Statistics -->
        <v-card variant="outlined" class="mb-6">
          <v-card-title class="text-subtitle-1"> 📊 データ統計 </v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="12" md="3">
                <div class="text-center">
                  <div class="text-h4 text-primary">
                    {{ mockProjectService.getAllProjects().length }}
                  </div>
                  <div class="text-caption text-medium-emphasis">総工事数</div>
                </div>
              </v-col>
              <v-col cols="12" md="3">
                <div class="text-center">
                  <div class="text-h4 text-warning">
                    {{ mockProjectService.getDraftProjects().length }}
                  </div>
                  <div class="text-caption text-medium-emphasis">下書き</div>
                </div>
              </v-col>
              <v-col cols="12" md="3">
                <div class="text-center">
                  <div class="text-h4 text-success">
                    {{ mockProjectService.getProjectsByStatus('承認済').length }}
                  </div>
                  <div class="text-caption text-medium-emphasis">承認済</div>
                </div>
              </v-col>
              <v-col cols="12" md="3">
                <div class="text-center">
                  <div class="text-h4 text-info">
                    {{ mockProjectService.getProjectsByStatus('完了').length }}
                  </div>
                  <div class="text-caption text-medium-emphasis">完了</div>
                </div>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>

        <!-- Action Buttons -->
        <v-row class="mb-4">
          <v-col cols="12" md="4">
            <v-btn
              color="black"
              variant="elevated"
              block
              size="large"
              prepend-icon="mdi-folder-open"
              @click="openDialog"
            >
              全ての工事を選択
            </v-btn>
          </v-col>
          <v-col cols="12" md="4">
            <v-btn
              color="warning"
              variant="elevated"
              block
              size="large"
              prepend-icon="mdi-file-document-edit"
              @click="loadDraftProjects"
            >
              下書きのみ表示
            </v-btn>
          </v-col>
          <v-col cols="12" md="4">
            <v-btn
              color="primary"
              variant="outlined"
              block
              size="large"
              prepend-icon="mdi-chart-bar"
              @click="getStats"
            >
              統計を表示
            </v-btn>
          </v-col>
        </v-row>

        <!-- Current Filter Info -->
        <v-alert
          v-if="filterStatus"
          type="warning"
          variant="tonal"
          closable
          @click:close="filterStatus = ''"
        >
          <strong>フィルタ適用中:</strong>
          {{ statusOptions.find((s) => s.value === filterStatus)?.label }}
        </v-alert>

        <!-- Selected Project Info -->
        <v-card v-if="selectedProject" variant="outlined" color="success" class="mt-4">
          <v-card-title class="text-subtitle-1"> ✅ 選択中の工事 </v-card-title>
          <v-card-text>
            <div><strong>コード:</strong> {{ selectedProject.code }}</div>
            <div><strong>名称:</strong> {{ selectedProject.name }}</div>
            <div><strong>客先:</strong> {{ selectedProject.customer }}</div>
            <div><strong>責任者:</strong> {{ selectedProject.manager }}</div>
            <div>
              <strong>ステータス:</strong>
              <v-chip
                :color="selectedProject.status === '一時保存' ? 'warning' : 'success'"
                size="small"
              >
                {{ selectedProject.status }}
              </v-chip>
            </div>
          </v-card-text>
        </v-card>
      </v-card-text>
    </v-card>

    <!-- Project Selection Dialog -->
    <ProjectSelectionDialog
      v-model="showDialog"
      :projects="filteredProjects"
      :headers="headers"
      :selected-project="selectedProject"
      :search-query="searchQuery"
      :is-loading="isLoading"
      @update:search-query="searchQuery = $event"
      @select="handleSelectProject"
      @confirm="handleConfirm"
      @cancel="handleCancel"
    />
  </v-container>
</template>

<style scoped lang="scss">
@use '@/assets/project/project-selection-dialog-demo.scss';
</style>
