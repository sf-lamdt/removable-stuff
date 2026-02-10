<template>
  <div class="ui-063">
    <div class="d-flex align-center justify-space-between mb-4">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">監査ログ</h1>
        <div class="text-body-2 text-grey-darken-1">
          フィルター → 一覧 → 行クリックで詳細 → CSV出力
        </div>
      </div>

      <div class="d-flex ga-2">
        <v-btn variant="outlined" prepend-icon="mdi-refresh" @click="resetFilters">
          リセット
        </v-btn>
        <v-btn color="black" prepend-icon="mdi-file-download" @click="exportCsv"> CSV出力 </v-btn>
      </div>
    </div>

    <v-card elevation="2" class="mb-4">
      <v-card-title class="text-subtitle-1 font-weight-bold">① フィルター</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="12" md="3">
            <v-text-field
              v-model="filters.user"
              label="ユーザー"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>

          <v-col cols="12" md="3">
            <v-select
              v-model="filters.actionType"
              :items="actionTypes"
              item-title="title"
              item-value="value"
              label="操作種別"
              variant="outlined"
              density="comfortable"
            />
          </v-col>

          <v-col cols="12" md="3">
            <v-text-field
              v-model="filters.dateFrom"
              type="date"
              label="開始日"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>

          <v-col cols="12" md="3">
            <v-text-field
              v-model="filters.dateTo"
              type="date"
              label="終了日"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="filters.target"
              label="対象（工事/RA/ユーザーなど）"
              variant="outlined"
              density="comfortable"
              clearable
            />
          </v-col>

          <v-col cols="12" md="6" class="d-flex align-center justify-end">
            <v-chip size="small" variant="tonal" class="mr-2">
              件数: {{ filteredLogs.length }}
            </v-chip>
            <v-btn color="black" prepend-icon="mdi-magnify" @click="applySearch"> 検索 </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <v-card elevation="2">
      <v-card-title
        class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
      >
        ② ログ一覧
        <v-chip size="small" variant="tonal">Audit Log Table</v-chip>
      </v-card-title>
      <v-divider />

      <v-card-text>
        <v-data-table
          :headers="headers"
          :items="filteredLogs"
          item-value="id"
          show-expand
          v-model:expanded="expanded"
          density="comfortable"
          class="elevation-0"
          :items-per-page="10"
          @click:row="onClickRow"
        >
          <template v-slot:[`item.action`]="{ item }">
            <v-chip size="small" variant="tonal" :color="actionColor(getRow(item).action)">
              {{ getRow(item).action }}
            </v-chip>
          </template>

          <template v-slot:[`item.details`]="{ item }">
            <span class="text-truncate d-inline-block" style="max-width: 380px">
              {{ getRow(item).details }}
            </span>
          </template>

          <template v-slot:expanded-row="{ columns, item }">
            <tr>
              <td :colspan="columns.length">
                <v-card variant="tonal" class="pa-4 my-2">
                  <div class="text-subtitle-2 font-weight-bold mb-2">詳細</div>
                  <v-row>
                    <v-col cols="12" md="6">
                      <div class="text-body-2"><b>日時:</b> {{ getRow(item).timestamp }}</div>
                      <div class="text-body-2"><b>ユーザー:</b> {{ getRow(item).user }}</div>
                      <div class="text-body-2"><b>操作:</b> {{ getRow(item).action }}</div>
                      <div class="text-body-2"><b>対象:</b> {{ getRow(item).target }}</div>
                    </v-col>
                    <v-col cols="12" md="6">
                      <div class="text-body-2"><b>詳細内容:</b></div>
                      <div class="text-body-2 mt-1" style="white-space: pre-wrap">
                        {{ getRow(item).details }}
                      </div>
                    </v-col>
                  </v-row>
                </v-card>
              </td>
            </tr>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { useAuditLogController } from '../controller/auditLog.controller'

const {
  // State
  filters,
  expanded,
  actionTypes,
  headers,

  // Computed
  filteredLogs,

  // Methods
  getRow,
  applySearch,
  resetFilters,
  onClickRow,
  actionColor,
  exportCsv
} = useAuditLogController()
</script>

<style scoped lang="scss">
@use '@/assets/adminsystem/audit-log.scss';
</style>
