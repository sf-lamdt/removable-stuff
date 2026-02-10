<template>
  <div class="ui-054">
    <div class="d-flex align-center justify-space-between mb-4">
      <h1 class="text-h5 font-weight-bold">日付別工事人員一覧</h1>
      <v-btn variant="outlined" prepend-icon="mdi-arrow-left" @click="goBack"> 戻る </v-btn>
    </div>

    <!-- Filter -->
    <v-card elevation="2" class="mb-4">
      <v-card-title class="text-subtitle-1 font-weight-bold">Filter</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="12" md="2">
            <v-text-field
              v-model="filters.dateFrom"
              type="date"
              label="日付範囲"
              variant="outlined"
              density="comfortable"
            />
          </v-col>
          <v-col cols="12" md="2" class="d-flex align-end">
            <v-text-field
              v-model="filters.dateTo"
              type="date"
              label="～"
              variant="outlined"
              density="comfortable"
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
              density="comfortable"
            />
          </v-col>
          <v-col cols="12" md="2" class="d-flex align-end">
            <v-btn color="black" prepend-icon="mdi-magnify" @click="buildPreview"> 検索 </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Project List -->
    <v-card elevation="2" class="mb-4">
      <v-card-title
        class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
      >
        <div class="d-flex align-center ga-2">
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
        <v-chip size="small" variant="tonal" color="black">
          選択: {{ selectedCodes.length }}件
        </v-chip>
      </v-card-title>
      <v-divider />
      <v-card-text>
        <v-data-table
          :headers="headers"
          :items="preview"
          density="comfortable"
          class="elevation-0"
          :items-per-page="25"
        >
          <template v-slot:[`item.select`]="{ item }">
            <v-checkbox-btn
              density="compact"
              :model-value="isSelected(`${item.projectCode}-${item.date}`)"
              @update:modelValue="toggle(`${item.projectCode}-${item.date}`)"
            />
          </template>

          <template v-slot:[`item.date`]="{ item }">
            <span class="text-body-2">{{ formatDateDisplay(item.date) }}</span>
          </template>

          <template v-slot:[`item.workerCount`]="{ item }">
            <span>{{ item.workerCount }}名</span>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>

    <!-- Export Action -->
    <v-card elevation="2">
      <v-card-text class="d-flex justify-end">
        <v-btn
          color="black"
          prepend-icon="mdi-file-excel"
          :disabled="selectedCodes.length === 0"
          @click="exportExcel"
        >
          Excel出力
        </v-btn>
      </v-card-text>
    </v-card>

    <v-snackbar v-model="snackbar" :timeout="2500">{{ snackText }}</v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { useExportController } from '../controller/export.controller'

const {
  filters,
  deptOptions,
  preview,
  headers,
  selectedCodes,
  allVisibleSelected,
  someVisibleSelected,
  snackbar,
  snackText,
  resetFilters,
  buildPreview,
  toggle,
  toggleAllVisible,
  isSelected,
  formatDateDisplay,
  exportExcel,
  goBack
} = useExportController()
</script>

<style scoped lang="scss">
@use '@/assets/affairs/personnel-export-view.scss';
</style>
