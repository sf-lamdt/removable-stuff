<script setup lang="ts">
/**
 * UI-047: Safety Analytics
 * Main view component
 */
import { onMounted } from 'vue'
import { useSafetyAnalyticsController } from '../controller/controller'
import { DIVISIONS, TABLE_HEADERS, CHART_COLORS } from '../consts/analytics.constants'
import type { OverdueProjectItem } from '../entities/entities'

const analyticsController = useSafetyAnalyticsController()

// Access refs directly from controller to maintain reactivity
const selectedDivision = analyticsController.selectedDivision
const selectedDepartment = analyticsController.selectedDepartment
const filteredDepartments = analyticsController.filteredDepartments
const raMeetingChart = analyticsController.raMeetingChart
const completionChart = analyticsController.completionChart
const filteredOverdueProjects = analyticsController.filteredOverdueProjects
const isLoading = analyticsController.isLoading

// Destructure methods directly (not refs)
const {
  load,
  handleDivisionChange,
  handleDepartmentChange,
  handleChartSegmentClick,
  handleProjectRowClick,
  handleExport,
  handleBack
} = analyticsController

onMounted(() => {
  void load()
})

// Calculate percentage for chart segments
const calculatePercentage = (value: number, total: number): number => {
  if (total === 0) return 0
  return Math.round((value / total) * 100)
}

// Format category display
const formatCategory = (category: string): string => {
  if (category === 'overdue') return '⚠️予定超過'
  if (category === 'overdue3Months') return '🔴3ヶ月超過'
  return category
}
</script>

<template>
  <div class="safety-analytics-container">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-4">
      <h1 class="text-h4 font-weight-bold">安全分析</h1>
      <v-btn color="black" variant="elevated" class="text-none" @click="handleExport">
        分析データ出力
      </v-btn>
    </div>

    <!-- Department Filters -->
    <v-card elevation="2" class="pa-4 mb-6">
      <v-row align="center">
        <v-col cols="12" sm="6" md="3">
          <v-select
            v-model="selectedDivision"
            :items="DIVISIONS"
            item-title="name"
            item-value="code"
            label="本部選択"
            variant="outlined"
            density="compact"
            clearable
            @update:model-value="handleDivisionChange"
          />
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <v-select
            v-model="selectedDepartment"
            :items="filteredDepartments"
            item-title="name"
            item-value="code"
            label="部署選択"
            variant="outlined"
            density="compact"
            :disabled="!selectedDivision"
            clearable
            @update:model-value="handleDepartmentChange"
          />
        </v-col>
      </v-row>
    </v-card>

    <!-- Chart 1: 部署別RAミーティング実施完了状況 -->
    <v-card elevation="2" class="pa-6 mb-6">
      <h2 class="text-h5 font-weight-bold mb-4">部署別RAミーティング実施完了状況</h2>

      <div v-for="(item, index) in raMeetingChart" :key="index" class="mb-6">
        <div class="d-flex align-center mb-2">
          <span class="text-body-1 font-weight-medium mr-4" style="min-width: 100px">
            {{ item.departmentName }}
          </span>
          <div class="chart-bar-container flex-grow-1">
            <div class="chart-bar">
              <!-- RA実施済 (Green) -->
              <div
                v-if="item.conducted > 0"
                class="chart-segment"
                :style="{
                  width: `${calculatePercentage(item.conducted, item.total)}%`,
                  backgroundColor: CHART_COLORS.raMeeting.conducted
                }"
                :title="`RA実施済: ${item.conducted}`"
                @click="handleChartSegmentClick('raMeeting', item.departmentName, 'conducted')"
              ></div>
              <!-- 未実施(開始前) (Yellow) -->
              <div
                v-if="item.notConductedBeforeStart > 0"
                class="chart-segment"
                :style="{
                  width: `${calculatePercentage(item.notConductedBeforeStart, item.total)}%`,
                  backgroundColor: CHART_COLORS.raMeeting.notConductedBeforeStart
                }"
                :title="`未実施(開始前): ${item.notConductedBeforeStart}`"
                @click="
                  handleChartSegmentClick(
                    'raMeeting',
                    item.departmentName,
                    'notConductedBeforeStart'
                  )
                "
              ></div>
              <!-- 未実施(開始後) (Red) -->
              <div
                v-if="item.notConductedAfterStart > 0"
                class="chart-segment"
                :style="{
                  width: `${calculatePercentage(item.notConductedAfterStart, item.total)}%`,
                  backgroundColor: CHART_COLORS.raMeeting.notConductedAfterStart
                }"
                :title="`未実施(開始後): ${item.notConductedAfterStart}`"
                @click="
                  handleChartSegmentClick(
                    'raMeeting',
                    item.departmentName,
                    'notConductedAfterStart'
                  )
                "
              ></div>
            </div>
            <!-- Percentage markers -->
            <div class="chart-markers">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>
        </div>
        <!-- Statistics -->
        <div class="chart-stats text-body-2 ml-4 mb-4">
          <span class="mr-4">承認済:{{ item.total }}</span>
          <span class="mr-4">RA実施済:{{ item.conducted }}</span>
          <span class="mr-4">未実施(開始前):{{ item.notConductedBeforeStart }}</span>
          <span>未実施(開始後):{{ item.notConductedAfterStart }}</span>
        </div>
      </div>

      <!-- Legend -->
      <div class="chart-legend mt-4">
        <div class="d-flex align-center flex-wrap gap-4">
          <div class="d-flex align-center">
            <div
              class="legend-color"
              :style="{ backgroundColor: CHART_COLORS.raMeeting.conducted }"
            ></div>
            <span class="text-body-2 ml-2">RA実施済</span>
          </div>
          <div class="d-flex align-center">
            <div
              class="legend-color"
              :style="{ backgroundColor: CHART_COLORS.raMeeting.notConductedBeforeStart }"
            ></div>
            <span class="text-body-2 ml-2">未実施(開始前)</span>
          </div>
          <div class="d-flex align-center">
            <div
              class="legend-color"
              :style="{ backgroundColor: CHART_COLORS.raMeeting.notConductedAfterStart }"
            ></div>
            <span class="text-body-2 ml-2">未実施(開始後)</span>
          </div>
        </div>
      </div>
    </v-card>

    <!-- Chart 2: 工事完了状況 -->
    <v-card elevation="2" class="pa-6 mb-6">
      <h2 class="text-h5 font-weight-bold mb-4">工事完了状況</h2>

      <div v-for="(item, index) in completionChart" :key="index" class="mb-6">
        <div class="d-flex align-center mb-2">
          <span class="text-body-1 font-weight-medium mr-4" style="min-width: 100px">
            {{ item.departmentName }}
          </span>
          <div class="chart-bar-container flex-grow-1">
            <div class="chart-bar">
              <!-- 完了済 (Green) -->
              <div
                v-if="item.completed > 0"
                class="chart-segment"
                :style="{
                  width: `${calculatePercentage(item.completed, item.total)}%`,
                  backgroundColor: CHART_COLORS.completion.completed
                }"
                :title="`完了済: ${item.completed}`"
                @click="handleChartSegmentClick('completion', item.departmentName, 'completed')"
              ></div>
              <!-- 予定内(未完了) (Gray) -->
              <div
                v-if="item.onSchedule > 0"
                class="chart-segment"
                :style="{
                  width: `${calculatePercentage(item.onSchedule, item.total)}%`,
                  backgroundColor: CHART_COLORS.completion.onSchedule
                }"
                :title="`予定内(未完了): ${item.onSchedule}`"
                @click="handleChartSegmentClick('completion', item.departmentName, 'onSchedule')"
              ></div>
              <!-- 予定超過 (Orange) -->
              <div
                v-if="item.overdue > 0"
                class="chart-segment"
                :style="{
                  width: `${calculatePercentage(item.overdue, item.total)}%`,
                  backgroundColor: CHART_COLORS.completion.overdue
                }"
                :title="`予定超過: ${item.overdue}`"
                @click="handleChartSegmentClick('completion', item.departmentName, 'overdue')"
              ></div>
              <!-- 3ヶ月超過 (Red) -->
              <div
                v-if="item.overdue3Months > 0"
                class="chart-segment"
                :style="{
                  width: `${calculatePercentage(item.overdue3Months, item.total)}%`,
                  backgroundColor: CHART_COLORS.completion.overdue3Months
                }"
                :title="`3ヶ月超過: ${item.overdue3Months}`"
                @click="
                  handleChartSegmentClick('completion', item.departmentName, 'overdue3Months')
                "
              ></div>
            </div>
            <!-- Percentage markers -->
            <div class="chart-markers">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>
        </div>
        <!-- Statistics -->
        <div class="chart-stats text-body-2 ml-4 mb-4">
          <span class="mr-4">承認済:{{ item.total }}</span>
          <span class="mr-4">完了:{{ item.completed }}</span>
          <span class="mr-4">予定内:{{ item.onSchedule }}</span>
          <span class="mr-4">予定超過:{{ item.overdue }}</span>
          <span>3ヶ月超過:{{ item.overdue3Months }}</span>
        </div>
      </div>

      <!-- Legend -->
      <div class="chart-legend mt-4">
        <div class="d-flex align-center flex-wrap gap-4">
          <div class="d-flex align-center">
            <div
              class="legend-color"
              :style="{ backgroundColor: CHART_COLORS.completion.completed }"
            ></div>
            <span class="text-body-2 ml-2">完了済</span>
          </div>
          <div class="d-flex align-center">
            <div
              class="legend-color"
              :style="{ backgroundColor: CHART_COLORS.completion.onSchedule }"
            ></div>
            <span class="text-body-2 ml-2">予定内(未完了)</span>
          </div>
          <div class="d-flex align-center">
            <div
              class="legend-color"
              :style="{ backgroundColor: CHART_COLORS.completion.overdue }"
            ></div>
            <span class="text-body-2 ml-2">予定超過</span>
          </div>
          <div class="d-flex align-center">
            <div
              class="legend-color"
              :style="{ backgroundColor: CHART_COLORS.completion.overdue3Months }"
            ></div>
            <span class="text-body-2 ml-2">3ヶ月超過</span>
          </div>
        </div>
      </div>
    </v-card>

    <!-- Detail Table: 予定超過・3ヶ月超過 工事一覧 -->
    <v-card elevation="2" class="pa-4 mb-6">
      <h2 class="text-h5 font-weight-bold mb-4">予定超過・3ヶ月超過 工事一覧</h2>
      <v-data-table
        :headers="TABLE_HEADERS"
        :items="filteredOverdueProjects"
        :items-per-page="10"
        :loading="isLoading"
        class="elevation-0"
        @click:row="
          (_event: Event, context: { item: OverdueProjectItem }) =>
            handleProjectRowClick(context.item)
        "
      >
        <!-- Category slot -->
        <template v-slot:[`item.category`]="{ item }">
          <v-chip
            :color="item.category === 'overdue3Months' ? 'red' : 'orange'"
            size="small"
            variant="flat"
          >
            {{ formatCategory(item.category) }}
          </v-chip>
        </template>
      </v-data-table>
    </v-card>

    <!-- Back Button -->
    <div class="d-flex justify-end">
      <v-btn color="grey" variant="outlined" class="text-none" @click="handleBack"> 戻る </v-btn>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/safety/safety-analytics-view.scss';
</style>
