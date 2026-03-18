<script setup lang="ts">
/**
 * SC-03-01: Project Search & List (formerly UI-010)
 * Uses P-06-01: Labor Insurance Search Pattern (merged from UI-051)
 */
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { useProjectListController } from '../controller/controller'
import { useStoreCleanup } from '@/common/composables/useStoreCleanup'
import ProjectListContent from './components/ProjectListContent.vue'
import ProjectOverviewDialog from './components/ProjectOverviewDialog.vue'
import type { ProjectItem } from '../entities/entities'

const router = useRouter()
const projectListController = useProjectListController()
useStoreCleanup(projectListController)

const {
  searchFilters,
  searchConditions,
  searchMode,
  tableHeaders,
  customerOptions,
  statusOptions,
  divisionOptions,
  departmentOptions,
  sectionOptions,
  filteredProjects,
  paginatedProjects,
  page,
  itemsPerPage,
  totalPages,
  isLoading,
  errorMessage,
  isSelectionMode,
  selectedProjectForCopy
} = storeToRefs(projectListController)

// Dialog state
const showOverviewDialog = ref(false)
const selectedProjectForOverview = ref<ProjectItem | null>(null)

const handleItemsPerPageChange = (value: number) => {
  itemsPerPage.value = value
  page.value = 1 // Reset to first page when changing items per page
}

const {
  load,
  handleSearch,
  handleClear,
  handleExport,
  handleEdit,
  handleDelete,
  // handleDetail is now defined locally, so it's removed from destructuring
  getStatusColor,
  handleCreateNew,
  handleEnterSelectionMode,
  handleCancelSelectionMode,
  handleSelectProjectForCopy,
  handleCopySelected,
  handleCopyProject,
  canCopyProject,
  getAvailableActions,
  handleUpdateSearchConditions,
  handleUpdateSearchMode,
  handleSaveCurrentConditions
} = projectListController

const handleBack = () => {
  router.push({ name: ROUTE_NAMES.DASHBOARD })
}

// Handle row click - Show overview dialog
const handleRowClick = (project: ProjectItem) => {
  selectedProjectForOverview.value = project
  showOverviewDialog.value = true
}

// Handle view detail from dialog
const handleViewDetail = (project: ProjectItem) => {
  router.push({
    name: ROUTE_NAMES.UI_016,
    params: { projectCode: project.code },
    query: { from: 'list' }
  })
}

const handleDetail = (project: any, action?: string) => {
  router.push({
    name: ROUTE_NAMES.UI_016,
    params: { projectCode: project.code },
    query: action ? { from: 'list', action } : { from: 'list' }
  })
}

const handleSubmit = (project: any) => {
  // Navigate to submit confirmation
  router.push({
    name: ROUTE_NAMES.UI_017,
    query: { projectCode: project.code }
  })
}

const handleComplete = (project: any) => {
  // Navigate to detail view with complete action
  router.push({
    name: ROUTE_NAMES.UI_016,
    params: { projectCode: project.code },
    query: { from: 'list', action: 'complete' }
  })
}

onMounted(() => {
  void load()
})
</script>

<template>
  <ProjectListContent
    v-model:search-filters="searchFilters"
    v-model:search-conditions="searchConditions"
    v-model:search-mode="searchMode"
    v-model:page="page"
    :table-headers="tableHeaders"
    :customer-options="customerOptions"
    :status-options="statusOptions"
    :division-options="divisionOptions"
    :department-options="departmentOptions"
    :section-options="sectionOptions"
    :filtered-projects="filteredProjects"
    :paginated-projects="paginatedProjects"
    :items-per-page="itemsPerPage"
    :total-pages="totalPages"
    :is-loading="isLoading"
    :error-message="errorMessage"
    :is-selection-mode="isSelectionMode"
    :selected-project-for-copy="selectedProjectForCopy"
    @search="handleSearch"
    @clear="handleClear"
    @export="handleExport"
    @back="handleBack"
    @row-click="handleRowClick"
    @edit="handleEdit"
    @delete="handleDelete"
    @submit="handleSubmit"
    @complete="handleComplete"
    @detail="handleDetail"
    @get-status-color="getStatusColor"
    @create-new="handleCreateNew"
    @enter-selection-mode="handleEnterSelectionMode"
    @cancel-selection-mode="handleCancelSelectionMode"
    @select-project-for-copy="handleSelectProjectForCopy"
    @copy-selected="handleCopySelected"
    @copy-project="handleCopyProject"
    @can-copy-project="canCopyProject"
    @get-available-actions="getAvailableActions"
    @update:items-per-page="handleItemsPerPageChange"
    @update:search-conditions="handleUpdateSearchConditions"
    @update:search-mode="handleUpdateSearchMode"
    @save-current-conditions="handleSaveCurrentConditions"
  />

  <!-- Project Overview Dialog -->
  <ProjectOverviewDialog
    v-model="showOverviewDialog"
    :project="selectedProjectForOverview"
    @view-detail="handleViewDetail"
  />
</template>
