<template>
  <div class="ui-061">
    <div class="d-flex align-center justify-space-between mb-4">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">ユーザー管理</h1>
        <div class="text-body-2 text-grey-darken-1">
          検索 → 一覧 → 作成/編集/無効化 / CSV一括インポート
        </div>
      </div>

      <div class="d-flex ga-2">
        <v-btn variant="outlined" prepend-icon="mdi-file-delimited" @click="openBulkImport">
          CSV一括インポート
        </v-btn>
        <v-btn color="black" prepend-icon="mdi-plus" @click="openCreate"> 新規ユーザー作成 </v-btn>
      </div>
    </div>

    <v-card elevation="2" class="mb-4">
      <v-card-title class="text-subtitle-1 font-weight-bold">① 検索 / フィルタ</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field
              v-model="filters.name"
              label="氏名"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field
              v-model="filters.email"
              label="メール"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>
          <v-col cols="12" md="4">
            <v-autocomplete
              v-model="filters.department"
              :items="deptOptions"
              item-title="title"
              item-value="value"
              label="部署"
              variant="outlined"
              density="comfortable"
              clearable
              auto-select-first
              :menu-props="{ maxHeight: 200 }"
            />
          </v-col>

          <v-col cols="12" md="4">
            <v-select
              v-model="filters.role"
              :items="roleOptionsWithAll"
              item-title="title"
              item-value="value"
              label="権限"
              variant="outlined"
              density="comfortable"
            />
          </v-col>

          <v-col cols="12" md="4">
            <v-select
              v-model="filters.status"
              :items="statusOptions"
              item-title="title"
              item-value="value"
              label="状態"
              variant="outlined"
              density="comfortable"
            />
          </v-col>

          <v-col cols="12" md="4" class="d-flex align-center justify-end">
            <v-btn variant="tonal" prepend-icon="mdi-refresh" @click="resetFilters">
              リセット
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <v-card elevation="2">
      <v-card-title
        class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
      >
        ② ユーザー一覧
        <v-chip size="small" variant="tonal">件数: {{ filteredUsers.length }}</v-chip>
      </v-card-title>
      <v-divider />

      <v-card-text>
        <v-data-table
          :headers="headers"
          :items="filteredUsers"
          density="comfortable"
          class="elevation-0"
          :items-per-page="10"
        >
          <!-- Empty State -->
          <template v-slot:no-data>
            <EmptyState
              icon="mdi-account-group-outline"
              message="ユーザーがいません"
              description="新しいユーザーを追加してください"
              action-text="新規ユーザー作成"
              action-icon="mdi-account-plus"
              @action="openCreate"
            />
          </template>

          <template v-slot:[`item.department`]="{ item }">
            <span>{{ deptLabel(rowOf(item).department) }}</span>
          </template>

          <template v-slot:[`item.roles`]="{ item }">
            <div class="d-flex flex-wrap ga-1">
              <v-chip v-for="r in rowOf(item).roles" :key="r" size="x-small" variant="tonal">
                {{ roleLabel(r) }}
              </v-chip>
            </div>
          </template>

          <template v-slot:[`item.status`]="{ item }">
            <v-chip
              size="small"
              variant="tonal"
              :color="rowOf(item).status === 'ACTIVE' ? 'success' : 'error'"
            >
              {{ statusLabel(rowOf(item).status) }}
            </v-chip>
          </template>

          <template v-slot:[`item.lastLoginAt`]="{ item }">
            <span class="text-body-2">
              {{ formatDateTime(rowOf(item).lastLoginAt) }}
            </span>
          </template>

          <template v-slot:[`item.actions`]="{ item }">
            <div class="d-flex ga-2 justify-end">
              <v-btn
                size="small"
                variant="outlined"
                prepend-icon="mdi-pencil"
                @click="openEdit(rowOf(item))"
              >
                編集
              </v-btn>

              <v-btn
                size="small"
                variant="outlined"
                color="black"
                prepend-icon="mdi-cancel"
                :disabled="rowOf(item).status === 'INACTIVE'"
                @click="openDeactivate(rowOf(item))"
              >
                無効化
              </v-btn>
            </div>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>

    <!-- UI-065 modal -->
    <UserUpsertModal
      v-model="showUpsert"
      :mode="upsertMode"
      :initial="selectedUser"
      @saved="onSavedUser"
    />

    <!-- Bulk import modal -->
    <UserBulkImportModal v-model="showBulkImport" @imported="onImportedUsers" />

    <!-- Deactivate confirm -->
    <v-dialog v-model="showDeactivate" max-width="560">
      <v-card>
        <v-card-title class="text-subtitle-1 font-weight-bold">無効化確認</v-card-title>
        <v-divider />
        <v-card-text>
          <div class="text-body-2 mb-2">以下ユーザーを無効化しますか？</div>
          <ul class="text-body-2">
            <li>ID: {{ deactivating?.userId }}</li>
            <li>氏名: {{ deactivating?.nameJa }}</li>
            <li>メール: {{ deactivating?.email }}</li>
          </ul>
        </v-card-text>
        <v-divider />
        <v-card-actions class="justify-end">
          <v-btn variant="tonal" @click="showDeactivate = false">キャンセル</v-btn>
          <v-btn color="black" prepend-icon="mdi-check" @click="confirmDeactivate">無効化</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" :timeout="2500">
      {{ snackbarText }}
    </v-snackbar>
  </div>
</template>

<script setup lang="ts">
import EmptyState from '@/common/components/EmptyState.vue'
import { useUserManagerController } from '../controller/userManager.controller'
import UserUpsertModal from './components/UserUpsertModal.vue'
import UserBulkImportModal from './components/UserBulkImportModal.vue'

const {
  // State
  filters,
  showUpsert,
  upsertMode,
  selectedUser,
  showDeactivate,
  deactivating,
  showBulkImport,
  snackbar,
  snackbarText,

  // Constants
  headers,
  roleOptionsWithAll,
  statusOptions,
  deptOptions,

  // Computed
  filteredUsers,

  // Helpers
  roleLabel,
  statusLabel,
  deptLabel,
  rowOf,
  formatDateTime,

  // Methods
  resetFilters,
  openCreate,
  openEdit,
  onSavedUser,
  openDeactivate,
  confirmDeactivate,
  openBulkImport,
  onImportedUsers
} = useUserManagerController()
</script>

<style scoped lang="scss">
@use '@/assets/adminsystem/user-management.scss';
</style>
