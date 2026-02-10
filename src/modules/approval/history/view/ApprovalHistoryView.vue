<script setup lang="ts">
/**
 * UI-032: 承認履歴 - Approval History (v5.6)
 * Two different views:
 * - View A: Project-Specific History (from UI-018)
 * - View B: Approver's Own History (from Left Menu)
 */
import { onMounted, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { useApprovalHistoryController } from '../controller/controller'
import {
  APPROVAL_HISTORY_HEADERS,
  OWN_HISTORY_HEADERS,
  DECISION_LABELS,
  DECISION_COLORS
} from '../consts/history.constants'
import { ROUTE_NAMES } from '@/common/const/routes'

const route = useRoute()
const router = useRouter()
const historyController = useApprovalHistoryController()

const {
  viewMode,
  projectCode,
  projectName,
  projectManager,
  projectStatus,
  records,
  ownHistoryRecords,
  isLoading,
  dateRangeFilter,
  decisionFilter,
  statusFilter
} = storeToRefs(historyController)

const { initialize, initializeOwnHistory, handleBack, handleProjectClick, applyFilters } =
  historyController

// Determine view mode from route
const isProjectView = computed(() => viewMode.value === 'project')
const isOwnHistoryView = computed(() => viewMode.value === 'own')

onMounted(() => {
  const code = route.params.projectCode as string

  if (code) {
    // View A: Project-Specific History (from UI-018)
    void initialize(code)
  } else {
    // View B: Approver's Own History (from Left Menu)
    void initializeOwnHistory()
  }
})
</script>

<template>
  <div class="approval-history-container">
    <!-- View A: Project-Specific History -->
    <div v-if="isProjectView">
      <!-- Header -->
      <div class="d-flex justify-space-between align-center mb-6">
        <div>
          <h1 class="text-h4 font-weight-bold">承認履歴</h1>
          <p class="text-body-2 text-grey-darken-1 mt-1">工事別承認履歴</p>
        </div>
        <v-btn color="default" variant="outlined" @click="handleBack" class="text-none">
          <v-icon start>mdi-arrow-left</v-icon>
          戻る
        </v-btn>
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="text-center pa-8">
        <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
        <p class="mt-4 text-body-1">読み込み中...</p>
      </div>

      <!-- Content -->
      <div v-else>
        <!-- Section 1: Project Info Header -->
        <v-card elevation="2" class="mb-4">
          <v-card-title class="bg-primary text-white">
            <v-icon start>mdi-file-document</v-icon>
            工事情報
          </v-card-title>
          <v-card-text class="pa-4">
            <v-row>
              <v-col cols="12" md="3">
                <div class="text-caption text-grey">工事コード</div>
                <div class="text-body-1 font-weight-bold">{{ projectCode }}</div>
              </v-col>
              <v-col cols="12" md="5">
                <div class="text-caption text-grey">工事名称</div>
                <div class="text-body-1 font-weight-bold">{{ projectName }}</div>
              </v-col>
              <v-col cols="12" md="2">
                <div class="text-caption text-grey">工事責任者 (CM)</div>
                <div class="text-body-1">{{ projectManager }}</div>
              </v-col>
              <v-col cols="12" md="2">
                <div class="text-caption text-grey">現在のステータス</div>
                <v-chip color="success" size="small">{{ projectStatus }}</v-chip>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>

        <!-- Section 2: Approval History Table -->
        <v-card elevation="2">
          <v-card-title class="bg-success text-white">
            <v-icon start>mdi-check-decagram</v-icon>
            承認履歴詳細 ({{ records.length }} 件)
          </v-card-title>
          <v-card-text class="pa-0">
            <v-table>
              <thead>
                <tr>
                  <th
                    v-for="header in APPROVAL_HISTORY_HEADERS"
                    :key="header.key"
                    :style="{ width: header.width }"
                  >
                    {{ header.title }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="record in records" :key="record.stage">
                  <td class="font-weight-bold">第{{ record.stage }}承認</td>
                  <td>{{ record.dateTime.toLocaleString('ja-JP') }}</td>
                  <td>
                    <div class="font-weight-bold">{{ record.approverName }}</div>
                    <div class="text-caption text-grey">{{ record.approverRole }}</div>
                  </td>
                  <td>
                    <v-chip :color="DECISION_COLORS[record.decision]" size="small">
                      {{ DECISION_LABELS[record.decision] }}
                    </v-chip>
                  </td>
                  <td>
                    <div class="text-body-2">{{ record.comment }}</div>
                  </td>
                  <td>
                    <v-chip v-if="record.proxy" color="grey" size="small" variant="outlined">
                      {{ record.proxy }}
                    </v-chip>
                    <span v-else class="text-grey">-</span>
                  </td>
                  <td>
                    <v-chip color="default" size="small" variant="outlined">
                      {{ record.nextAction }}
                    </v-chip>
                  </td>
                </tr>
                <tr v-if="records.length === 0">
                  <td :colspan="APPROVAL_HISTORY_HEADERS.length" class="text-center pa-8 text-grey">
                    承認履歴がありません
                  </td>
                </tr>
              </tbody>
            </v-table>
          </v-card-text>
        </v-card>

        <!-- Section 3: Note about view-only -->
        <v-alert type="info" variant="tonal" density="compact" class="mt-4">
          <v-icon start>mdi-information</v-icon>
          この画面は閲覧専用です。PDF出力機能は削除されました。
        </v-alert>
      </div>
    </div>

    <!-- View B: Approver's Own History -->
    <div v-else-if="isOwnHistoryView">
      <!-- Header -->
      <div class="mb-6">
        <h1 class="text-h4 font-weight-bold">自分の承認履歴一覧</h1>
        <p class="text-body-2 text-grey-darken-1 mt-1">
          あなたが承認/却下した工事の履歴を表示します
        </p>
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="text-center pa-8">
        <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
        <p class="mt-4 text-body-1">読み込み中...</p>
      </div>

      <!-- Content -->
      <div v-else>
        <!-- Section 1: Filters -->
        <v-card elevation="2" class="mb-4">
          <v-card-title>
            <v-icon start>mdi-filter</v-icon>
            フィルター
          </v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="dateRangeFilter.start"
                  label="承認日（開始）"
                  type="date"
                  variant="outlined"
                  density="compact"
                  hide-details
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="dateRangeFilter.end"
                  label="承認日（終了）"
                  type="date"
                  variant="outlined"
                  density="compact"
                  hide-details
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="2">
                <v-select
                  v-model="decisionFilter"
                  label="判定"
                  :items="[
                    { title: '全て', value: 'ALL' },
                    { title: '承認', value: 'APPROVED' },
                    { title: '却下', value: 'REJECTED' }
                  ]"
                  variant="outlined"
                  density="compact"
                  hide-details
                ></v-select>
              </v-col>
              <v-col cols="12" md="2">
                <v-btn
                  color="black"
                  variant="elevated"
                  block
                  @click="applyFilters"
                  class="text-none"
                >
                  <v-icon start>mdi-magnify</v-icon>
                  検索
                </v-btn>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>

        <!-- Section 2: Own Approval History Table -->
        <v-card elevation="2">
          <v-card-title class="bg-success text-white">
            <v-icon start>mdi-history</v-icon>
            承認履歴 ({{ ownHistoryRecords.length }} 件)
          </v-card-title>
          <v-card-text class="pa-0">
            <v-data-table
              :headers="OWN_HISTORY_HEADERS"
              :items="ownHistoryRecords"
              :items-per-page="20"
              class="elevation-0"
              @click:row="handleProjectClick"
            >
              <template v-slot:item.projectCode="{ item }">
                <span class="font-weight-bold">{{ item.projectCode }}</span>
              </template>

              <template v-slot:item.approvalDate="{ item }">
                {{ item.approvalDate.toLocaleString('ja-JP') }}
              </template>

              <template v-slot:item.decision="{ item }">
                <v-chip :color="DECISION_COLORS[item.decision]" size="small">
                  {{ DECISION_LABELS[item.decision] }}
                </v-chip>
              </template>

              <template v-slot:item.projectStatus="{ item }">
                <v-chip color="default" size="small" variant="outlined">
                  {{ item.projectStatus }}
                </v-chip>
              </template>

              <template v-slot:no-data>
                <div class="text-center pa-8 text-grey">
                  <v-icon size="64" color="grey">mdi-history</v-icon>
                  <p class="mt-4">承認履歴がありません</p>
                </div>
              </template>
            </v-data-table>
          </v-card-text>
        </v-card>

        <!-- Section 3: Note about read-only access -->
        <v-alert type="info" variant="tonal" density="compact" class="mt-4">
          <v-icon start>mdi-information</v-icon>
          工事をクリックすると詳細画面（閲覧専用）に移動します。承認者は工事を編集できません。
        </v-alert>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/approval/approval-history-view.scss';
</style>
