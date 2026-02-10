<template>
  <div class="ui-051">
    <div class="d-flex align-center justify-space-between mb-4">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">労災保険検索・一覧（UI-051）</h1>
        <div class="text-body-2 text-grey-darken-1">
          フィルタ → 全選択 → 申請済設定/解除 → 一括報告（UI-053）
        </div>
      </div>

      <v-btn variant="outlined" prepend-icon="mdi-arrow-left" @click="goBack">
        戻る（UI-050）
      </v-btn>
    </div>

    <v-card elevation="2" class="mb-4">
      <v-card-title class="text-subtitle-1 font-weight-bold">① 検索条件</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field
              v-model="filters.keyword"
              label="キーワード（コード/名称/顧客）"
              variant="outlined"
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
            />
          </v-col>

          <v-col cols="12" md="2">
            <v-text-field
              v-model="filters.amountMin"
              type="number"
              label="金額Min"
              variant="outlined"
            />
          </v-col>
          <v-col cols="12" md="2">
            <v-text-field
              v-model="filters.amountMax"
              type="number"
              label="金額Max"
              variant="outlined"
            />
          </v-col>

          <v-col cols="12" md="3">
            <v-text-field v-model="filters.location" label="場所" variant="outlined" />
          </v-col>

          <v-col cols="12" md="3">
            <v-select
              v-model="filters.workContentType"
              :items="workContentTypeOptions"
              item-title="title"
              item-value="value"
              label="労災作業内容"
              variant="outlined"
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
            />
          </v-col>

          <v-col cols="12" md="3">
            <div class="d-flex align-center ga-2">
              <v-text-field
                v-model="filters.dateFrom"
                type="date"
                label="開始日"
                variant="outlined"
                style="flex: 1"
              />
              <span>〜</span>
              <v-text-field
                v-model="filters.dateTo"
                type="date"
                label="終了日"
                variant="outlined"
                style="flex: 1"
              />
            </div>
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

    <v-card elevation="2">
      <v-card-title
        class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
      >
        ② 検索結果
        <div class="d-flex ga-2 align-center">
          <v-chip size="small" variant="tonal">表示: {{ filtered.length }}</v-chip>
          <v-chip size="small" variant="tonal" color="black"
            >選択: {{ selectedCodes.length }}</v-chip
          >
        </div>
      </v-card-title>
      <v-divider />
      <v-card-text>
        <div class="d-flex align-center justify-space-between mb-2">
          <v-checkbox
            :model-value="allVisibleSelected"
            :indeterminate="someVisibleSelected && !allVisibleSelected"
            label="全選択（表示中）"
            hide-details
            density="compact"
            @update:modelValue="toggleAllVisible"
          />

          <div class="d-flex ga-2">
            <v-btn
              color="black"
              variant="elevated"
              :disabled="selectedCodes.length === 0"
              @click="batchSetApplied"
            >
              申請済に設定
            </v-btn>

            <v-btn
              variant="outlined"
              :disabled="selectedCodes.length === 0"
              @click="batchUnsetApplied"
            >
              未申請に戻す
            </v-btn>

            <v-btn
              color="black"
              variant="elevated"
              :disabled="selectedCodes.length === 0"
              @click="batchSetExcluded"
            >
              対象外に設定
            </v-btn>

            <v-btn
              color="black"
              variant="elevated"
              prepend-icon="mdi-file-document-multiple"
              :disabled="selectedCodes.length === 0"
              @click="goBatch"
            >
              一括報告（UI-053）
            </v-btn>
          </div>
        </div>

        <v-data-table
          :headers="headers"
          :items="filtered"
          density="comfortable"
          class="elevation-0"
          :items-per-page="10"
          @click:row="onRowClick"
        >
          <!-- Empty State -->
          <template v-slot:no-data>
            <EmptyState
              icon="mdi-magnify"
              message="該当する工事が見つかりません"
              description="検索条件を変更して再度お試しください"
              action-text="条件を変更"
              action-icon="mdi-filter"
              @action="resetFilters"
            />
          </template>

          <template v-slot:[`item.select`]="{ item }">
            <v-checkbox-btn
              density="compact"
              :model-value="isSelected(rowOf(item).code)"
              @click.stop
              @update:modelValue="toggle(rowOf(item).code)"
            />
          </template>

          <template v-slot:[`item.contractAmount`]="{ item }">
            <span>{{ formatCurrency(rowOf(item).contractAmount) }}</span>
          </template>

          <template v-slot:[`item.period`]="{ item }">
            <span class="text-body-2"
              >{{ rowOf(item).periodFrom }} ～ {{ rowOf(item).periodTo }}</span
            >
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

        <div class="text-caption text-grey-darken-1 mt-2">
          ※ v5.7: 編集機能なし（GAは工事情報を編集不可）<br />
          ※ 行をクリックすると工事概要ダイアログが表示されます（UI-DLG-010）<br />
          ※ Excel出力はUI-050（一括報告）で対応
        </div>
      </v-card-text>
    </v-card>

    <v-snackbar v-model="snackbar" :timeout="2500">{{ snackText }}</v-snackbar>

    <!-- UI-DLG-010: Project Overview Dialog -->
    <ProjectOverviewDialog v-model="showProjectOverview" :project="selectedProjectForOverview" />
  </div>
</template>

<script setup lang="ts">
import EmptyState from '@/common/components/EmptyState.vue'
import { useSearchController } from '../controller/search.controller'
import ProjectOverviewDialog from '@/modules/project/list/view/components/ProjectOverviewDialog.vue'

const {
  filtered,
  filters,
  deptOptions,
  statusOptions,
  workContentTypeOptions,
  completionStatusOptions,
  headers,
  allVisibleSelected,
  someVisibleSelected,
  selectedCodes,
  snackbar,
  snackText,
  selectedProjectForOverview,
  showProjectOverview,

  resetFilters,
  performSearch,
  toggleAllVisible,
  batchSetApplied,
  batchUnsetApplied,
  batchSetExcluded,
  onRowClick,
  isSelected,
  toggle,
  rowOf,
  formatCurrency,
  statusLabel,
  statusColor,
  workContentTypeLabel,
  goBack,
  goBatch
} = useSearchController()
</script>

<style scoped>
.ui-051 {
  width: 100%;
}
</style>
