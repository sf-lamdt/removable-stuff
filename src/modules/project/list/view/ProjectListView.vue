<template>
  <div class="page-container">
    <!-- Zone A: Page Header -->
    <div class="page-header d-flex justify-space-between align-center mb-4">
      <h1
        screen-definition-document-id="SC-03-01"
        screen-component-id="page_title"
        class="text-h5"
      >工事一覧</h1>
      <v-btn
        v-if="controller.isCreateVisible()"
        screen-definition-document-id="SC-03-01"
        screen-component-id="btn_create"
        color="primary"
        :disabled="isLoading"
        @click="controller.handleCreate()"
      >
        <v-icon start>mdi-plus</v-icon>
        新規作成
      </v-btn>
    </div>

    <!-- Zone B: Search Filter — delegated to P-03-01 -->
    <SearchPanel
      default-state="open"
      parent-screen="SC-03-01"
      :show-deleted-status="controller.getUserRole() === 'ADMINISTRATOR'"
      @search="onSearch"
      @clear="onClear"
    />

    <!-- Zone C: Result Header -->
    <div class="result-header d-flex justify-space-between align-center my-4">
      <span
        screen-definition-document-id="SC-03-01"
        screen-component-id="result_count"
        class="text-body-1"
      >検索結果: {{ totalCount }}件</span>
      <div class="d-flex ga-2">
        <v-btn
          screen-definition-document-id="SC-03-01"
          screen-component-id="btn_refresh"
          variant="text"
          icon="mdi-refresh"
          size="small"
          :disabled="isLoading"
          @click="controller.handleRefresh()"
        />
        <v-btn
          v-if="controller.isExportVisible()"
          screen-definition-document-id="SC-03-01"
          screen-component-id="btn_export"
          variant="outlined"
          :disabled="isLoading"
          @click="controller.handleExport()"
        >
          Excel出力
        </v-btn>
      </div>
    </div>

    <!-- Zone D: Data Table -->
    <v-data-table
      :headers="TABLE_HEADERS"
      :items="items"
      :loading="isLoading"
      :sort-by="[{ key: sortBy, order: sortOrder }]"
      hide-default-footer
      @click:row="(_event: Event, row: { item: ProjectItem }) => onRowClick(row.item)"
      @update:sort-by="onSortChange"
    >
      <template v-slot:[`item.projectCode`]="{ item }">
        <a
          screen-definition-document-id="SC-03-01"
          screen-component-id="col_project_code"
          class="text-primary cursor-pointer"
          @click.stop="onRowClick(item)"
        >
          {{ item.projectCode }}
        </a>
      </template>

      <template v-slot:[`item.projectName`]="{ item }">
        <span
          screen-definition-document-id="SC-03-01"
          screen-component-id="col_project_name"
        >{{ item.projectName }}</span>
      </template>

      <template v-slot:[`item.customerName`]="{ item }">
        <span
          screen-definition-document-id="SC-03-01"
          screen-component-id="col_customer_name"
        >{{ item.customerName }}</span>
      </template>

      <template v-slot:[`item.cmName`]="{ item }">
        <span
          screen-definition-document-id="SC-03-01"
          screen-component-id="col_cm_name"
        >{{ item.cmName }}</span>
      </template>

      <template v-slot:[`item.period`]="{ item }">
        <span
          screen-definition-document-id="SC-03-01"
          screen-component-id="col_period"
        >{{ controller.formatPeriod(item.projectStartDate, item.projectEndDate) }}</span>
      </template>

      <template v-slot:[`item.raMeetingStatusDisplay`]="{ item }">
        <v-chip
          screen-definition-document-id="SC-03-01"
          screen-component-id="col_ra_meeting"
          :color="item.raMeetingStatus === 'COMPLETED' ? 'success' : 'error'"
          size="small"
        >
          {{ item.raMeetingStatusDisplay }}
        </v-chip>
      </template>

      <template v-slot:[`item.statusDisplay`]="{ item }">
        <v-chip
          screen-definition-document-id="SC-03-01"
          screen-component-id="col_status"
          :color="controller.getStatusColor(item.status)"
          size="small"
        >
          {{ item.statusDisplay }}
        </v-chip>
      </template>

      <template v-slot:[`item.actions`]="{ item }">
        <div
          screen-definition-document-id="SC-03-01"
          screen-component-id="col_actions"
          class="d-flex ga-1"
        >
          <!-- btn_edit — §6: DRAFT(Creator/Admin), AWAITING(CPIC/CM/Admin), APPROVED(CM/Admin) | ACT-09 -->
          <v-btn
            v-if="controller.isEditVisible(item)"
            screen-definition-document-id="SC-03-01"
            screen-component-id="btn_edit"
            variant="text"
            size="small"
            @click.stop="controller.handleEdit(item)"
          >
            編集
          </v-btn>

          <!-- btn_submit — CM/Admin + AWAITING_SUBMISSION only | ACT-10 -->
          <v-btn
            v-if="controller.isSubmitVisible(item)"
            screen-definition-document-id="SC-03-01"
            screen-component-id="btn_submit"
            variant="text"
            size="small"
            @click.stop="controller.handleSubmit(item)"
          >
            申請
          </v-btn>

          <!-- btn_delete — DRAFT + canDelete=true | ACT-11 -->
          <v-btn
            v-if="controller.isDeleteVisible(item)"
            screen-definition-document-id="SC-03-01"
            screen-component-id="btn_delete"
            variant="text"
            size="small"
            color="error"
            @click.stop="onDelete(item)"
          >
            削除
          </v-btn>

          <!-- btn_delete_request — AWAITING/APPROVED + CM/Admin | ACT-12 -->
          <v-btn
            v-if="controller.isDeleteRequestVisible(item)"
            screen-definition-document-id="SC-03-01"
            screen-component-id="btn_delete_request"
            variant="text"
            size="small"
            @click.stop="controller.handleDeleteRequest(item)"
          >
            削除申請
          </v-btn>

          <!-- btn_complete — APPROVED + CM/Admin | ACT-13 -->
          <v-btn
            v-if="controller.isCompleteVisible(item)"
            screen-definition-document-id="SC-03-01"
            screen-component-id="btn_complete"
            variant="text"
            size="small"
            @click.stop="controller.handleComplete(item)"
          >
            完了登録
          </v-btn>
        </div>
      </template>

      <template #no-data>
        <div class="text-center pa-4">工事が見つかりませんでした</div>
      </template>
    </v-data-table>

    <!-- Zone E: Pagination — delegated to P-08-06 -->
    <DataTablePagination
      :total="totalCount"
      :page="currentPage"
      :page-size="pageSize"
      :page-size-options="PAGE_SIZE_OPTIONS"
      @update:page="onPageChange"
      @update:page-size="onPageSizeChange"
    />

    <!-- DL-03-01: Project Overview Modal -->
    <ProjectOverviewModal
      :project-id="selectedProjectId"
      :visible="isOverviewModalVisible"
      @close="onOverviewModalClose"
      @copy="onCopyProject"
      @detail="onViewDetail"
    />

    <!-- DL-03-03: Delete Confirm Dialog -->
    <DeleteConfirmDialog
      :visible="isDeleteDialogVisible"
      :project-id="deleteTarget.projectId"
      :project-code="deleteTarget.projectCode"
      :project-name="deleteTarget.projectName"
      @confirm="onDeleteConfirm"
      @cancel="onDeleteCancel"
    />
  </div>
</template>

<script setup lang="ts">
// ==================== SC-03-01 — 工事一覧 / Project Search & List ====================
// Wired: 2026-03-21
// Route: /projects
// Controller: useProjectListController (sc-03-01-controller)
//
// Layout Zones:
//   Zone A — Page Header: 工事一覧 + [＋ 新規作成]
//   Zone B — Search Filter: P-03-01 (3-State Search)
//   Zone C — Result Header: 検索結果: XX件 + [Excel出力] + [更新]
//   Zone D — Data Table: sortable, paginated
//   Zone E — Pagination: P-08-06
//
// ACT Reference:
//   ACT-01: Page Load       ACT-04: Search       ACT-05: Sort
//   ACT-06: Pagination      ACT-06b: Refresh     ACT-07: Row Click → DL-03-01
//   ACT-08: Create          ACT-09: Edit         ACT-10: Submit
//   ACT-11: Delete          ACT-12: Delete Req   ACT-13: Complete
//   ACT-14: Export Excel
//
// RBAC:
//   btn_create: hidden for GA    btn_export: SO/Admin only
//   Action column: see §6 visibility matrix
//
// ====================================================================================

import { ref, reactive, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useStoreCleanup } from '@/common/composables/useStoreCleanup'

// Pattern components
import SearchPanel from '@/common/components/SearchPanel.vue'
import DataTablePagination from '@/common/components/DataTablePagination.vue'
import ProjectOverviewModal from '@/common/components/ProjectOverviewModal.vue'
import DeleteConfirmDialog from '@/common/components/DeleteConfirmDialog.vue'

// Controller
import { useProjectListController } from '../controller/controller'
import type { ProjectItem, SearchFilters } from '../entities/entities'

// ==================== Store ====================
const controller = useProjectListController()
useStoreCleanup(controller)

// ==================== 1. Domain state (from store) ====================
const {
  isLoading,
  items,
  totalCount,
  currentPage,
  pageSize,
  sortBy,
  sortOrder
} = storeToRefs(controller)

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100]

// Table headers — SDD §4.4 Column Definitions
const TABLE_HEADERS = [
  { title: '工事コード', key: 'projectCode', sortable: true },      // #5
  { title: '工事名称', key: 'projectName', sortable: true },        // #6
  { title: '客先', key: 'customerName', sortable: false },          // #7
  { title: '工事責任者', key: 'cmName', sortable: false },          // #8
  { title: '工事期間', key: 'period', sortable: true },             // #9
  { title: 'RAミーティング実施', key: 'raMeetingStatusDisplay', sortable: false }, // #10
  { title: 'ステータス', key: 'statusDisplay', sortable: true },    // #11
  { title: '操作', key: 'actions', sortable: false }                // #12
]

// Sort key mapping: v-data-table key → API-03-01 sort_by param
const SORT_KEY_MAP: Record<string, string> = {
  projectCode: 'project_code',
  projectName: 'project_name',
  period: 'project_start_date',
  statusDisplay: 'status'
}

// ==================== 2. Domain handlers ====================

// → P-03-01 @search | call API-03-01 GET with filters + page=1 | ACT-04 #01
const onSearch = (filters: SearchFilters): void => {
  controller.handleSearch(filters)
}

// → P-03-01 @clear | reset table to default | ACT-04 #02
const onClear = (): void => {
  controller.handleClear()
}

// → table header | sort column toggle | ACT-05
const onSortChange = (sortOptions: { key: string; order: string }[]): void => {
  if (sortOptions.length > 0) {
    const { key, order } = sortOptions[0]
    const apiSortKey = SORT_KEY_MAP[key] ?? key
    controller.handleSort(apiSortKey, order as 'asc' | 'desc')
  }
}

// → P-08-06 @update:page | paginate | ACT-06 #01
const onPageChange = (page: number): void => {
  controller.handlePageChange(page)
}

// → P-08-06 @update:page-size | change page size | ACT-06 #02
const onPageSizeChange = (size: number): void => {
  controller.handlePageSizeChange(size)
}

// ==================== 3. UI state (view-only) ====================

const selectedProjectId = ref('')
const isOverviewModalVisible = ref(false)
const isDeleteDialogVisible = ref(false)
const deleteTarget = reactive({
  projectId: '',
  projectCode: '',
  projectName: ''
})

// ==================== 4. UI handlers ====================

// → table row click | open DL-03-01 | ACT-07
const onRowClick = (item: ProjectItem): void => {
  selectedProjectId.value = item.projectId
  isOverviewModalVisible.value = true
}

// → btn_delete (col_actions) | open DL-03-03 | ACT-11
const onDelete = (item: ProjectItem): void => {
  deleteTarget.projectId = item.projectId
  deleteTarget.projectCode = item.projectCode
  deleteTarget.projectName = item.projectName
  isDeleteDialogVisible.value = true
}

// → DL-03-01 @close | close modal | DL-03-01 ACT-04
const onOverviewModalClose = (): void => {
  isOverviewModalVisible.value = false
}

// → DL-03-01 @copy | call API-03-06 POST | DL-03-01 ACT-03
const onCopyProject = (projectId: string): void => {
  isOverviewModalVisible.value = false
  controller.handleCopyProject(projectId)
}

// → DL-03-01 @detail | navigate to SC-03-08 | DL-03-01 ACT-02
const onViewDetail = (projectId: string): void => {
  isOverviewModalVisible.value = false
  controller.handleViewDetail(projectId)
}

// → DL-03-03 @confirm | call API-03-05 DELETE + refresh | DL-03-03 ACT-02
const onDeleteConfirm = (projectId: string): void => {
  isDeleteDialogVisible.value = false
  controller.handleDeleteConfirm(projectId)
}

// → DL-03-03 @cancel | close dialog | DL-03-03 ACT-03
const onDeleteCancel = (): void => {
  isDeleteDialogVisible.value = false
}

// ==================== Lifecycle ====================

// ACT-01: Page Load
onMounted(() => {
  controller.initialize()
})
</script>

<style scoped lang="scss">
.cursor-pointer {
  cursor: pointer;
}
</style>
