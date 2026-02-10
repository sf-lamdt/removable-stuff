<script setup lang="ts">
/**
 * Own Approval History - Main view component
 */
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useOwnApprovalHistoryController } from '../controller/controller'
import {
  DECISION_OPTIONS,
  STATUS_OPTIONS,
  DECISION_COLORS,
  DECISION_LABELS,
  PROJECT_STATUS_COLORS,
  PROJECT_STATUS_LABELS
} from '../consts/history.constants'

const router = useRouter()
const controller = useOwnApprovalHistoryController()
const { filteredItems, filters, isLoading } = storeToRefs(controller)
const { initialize, resetFilters } = controller

onMounted(() => {
  void initialize()
})

const navigateToDetail = (projectCode: string) => {
  router.push(`/projects/detail/${projectCode}`)
}

// Helper functions for template to fix linting errors
const getDecisionColor = (value: any) => {
  return DECISION_COLORS[value as keyof typeof DECISION_COLORS] || 'grey'
}

const getDecisionLabel = (value: any) => {
  return DECISION_LABELS[value as keyof typeof DECISION_LABELS] || value
}

const getProjectStatusColor = (value: any) => {
  return PROJECT_STATUS_COLORS[value as keyof typeof PROJECT_STATUS_COLORS] || 'grey'
}

const getProjectStatusLabel = (value: any) => {
  return PROJECT_STATUS_LABELS[value as keyof typeof PROJECT_STATUS_LABELS] || value
}

const formatDateTime = (value: any) => {
  if (!value) return '-'
  return new Date(value).toLocaleString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

<template>
  <div class="own-history-container">
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold">自らの承認履歴</h1>
      <p class="text-body-2 text-grey-darken-1 mt-1">あなたが承認・却下した案件の一覧です。</p>
    </div>

    <!-- Filters Section -->
    <v-card elevation="2" class="mb-6 pa-4">
      <v-row dense align="center">
        <v-col cols="12" md="3">
          <v-text-field
            v-model="filters.dateFrom"
            label="期間（から）"
            type="date"
            variant="outlined"
            density="compact"
            hide-details
          ></v-text-field>
        </v-col>
        <v-col cols="12" md="3">
          <v-text-field
            v-model="filters.dateTo"
            label="期間（まで）"
            type="date"
            variant="outlined"
            density="compact"
            hide-details
          ></v-text-field>
        </v-col>
        <v-col cols="12" md="2">
          <v-select
            v-model="filters.decision"
            :items="DECISION_OPTIONS"
            label="判定"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
        <v-col cols="12" md="2">
          <v-select
            v-model="filters.status"
            :items="STATUS_OPTIONS"
            label="ステータス"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
        <v-col cols="12" md="2" class="d-flex gap-2">
          <v-btn
            color="grey-lighten-3"
            variant="flat"
            @click="resetFilters"
            block
            class="text-none"
          >
            リセット
          </v-btn>
        </v-col>
      </v-row>
    </v-card>

    <!-- Results Table -->
    <v-card elevation="2">
      <v-data-table
        :headers="[
          { title: '工事コード', key: 'projectCode', width: '150px' },
          { title: '工事名称', key: 'projectName' },
          { title: '承認日時', key: 'approvedAt', width: '180px' },
          { title: '判定', key: 'decision', width: '120px', align: 'center' },
          { title: 'ステータス', key: 'projectStatus', width: '150px', align: 'center' }
        ]"
        :items="filteredItems"
        :loading="isLoading"
        hover
        class="cursor-pointer approval-history-table"
        @click:row="(_evt: any, { item }: any) => navigateToDetail(item.projectCode)"
        no-data-text="履歴が見つかりません"
      >
        <!-- Custom Column: 承認日時 -->
        <template #[`item.approvedAt`]="{ value }">
          {{ formatDateTime(value) }}
        </template>

        <!-- Custom Column: 判定 -->
        <template #[`item.decision`]="{ value }">
          <v-chip :color="getDecisionColor(value)" size="small" variant="flat">
            {{ getDecisionLabel(value) }}
          </v-chip>
        </template>

        <!-- Custom Column: ステータス -->
        <template #[`item.projectStatus`]="{ value }">
          <v-chip :color="getProjectStatusColor(value)" size="small" variant="outlined">
            {{ getProjectStatusLabel(value) }}
          </v-chip>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/approval/own-history.scss';
</style>
