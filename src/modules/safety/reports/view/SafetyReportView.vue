<script setup lang="ts">
/**
 * UI-044: Safety Reports
 * Main view component
 */
import { onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { useSafetyReportController } from '../controller/controller'
import {
  REPORT_TYPE_OPTIONS,
  DEPARTMENT_OPTIONS,
  BRANCH_OFFICE_OPTIONS,
  STATUS_OPTIONS
} from '../consts/reports.constants'

const router = useRouter()
const reportController = useSafetyReportController()

const { filters, reportData, isGenerating, isExporting, errors } = storeToRefs(reportController)
const { initialize, handleGenerateReport, handleExportExcel, handleBack } = reportController

const handleRaMeetingClick = (status: 'CONDUCTED' | 'NOT_CONDUCTED') => {
  router.push({
    name: ROUTE_NAMES.UI_010,
    query: { raMeeting: status }
  })
}

// Watch report type changes to auto-update date range
watch(
  () => filters.value.reportType,
  () => {
    initialize()
  }
)

onMounted(() => {
  initialize()
})
</script>

<template>
  <div class="safety-report-container">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <h1 class="text-h4 font-weight-bold">安全レポート</h1>
      <v-btn color="default" variant="outlined" @click="handleBack" class="text-none">
        <v-icon start>mdi-arrow-left</v-icon>
        ダッシュボードに戻る
      </v-btn>
    </div>

    <!-- Section 1: Report Type -->
    <v-card elevation="2" class="mb-4">
      <v-card-title class="bg-primary text-white">
        <v-icon start>mdi-file-chart</v-icon>
        レポート種類
      </v-card-title>
      <v-card-text class="pa-4">
        <v-select
          v-model="filters.reportType"
          :items="REPORT_TYPE_OPTIONS"
          label="レポート種類"
          variant="outlined"
          density="comfortable"
        ></v-select>
      </v-card-text>
    </v-card>

    <!-- Section 2: Filters (v5.6) -->
    <v-card elevation="2" class="mb-4">
      <v-card-title class="bg-grey-lighten-2">
        <v-icon start>mdi-filter</v-icon>
        フィルター
      </v-card-title>
      <v-card-text class="pa-4">
        <v-row>
          <v-col cols="12" md="3">
            <v-select
              v-model="filters.department"
              :items="DEPARTMENT_OPTIONS"
              label="部署"
              variant="outlined"
              density="comfortable"
            ></v-select>
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="filters.branchOffice"
              :items="BRANCH_OFFICE_OPTIONS"
              label="担当事業所"
              variant="outlined"
              density="comfortable"
            ></v-select>
          </v-col>
          <v-col cols="12" md="3">
            <v-select
              v-model="filters.status"
              :items="STATUS_OPTIONS"
              label="ステータス"
              variant="outlined"
              density="comfortable"
            ></v-select>
          </v-col>
          <v-col cols="12" md="3">
            <v-text-field
              v-model="filters.startDate"
              label="開始日"
              type="date"
              variant="outlined"
              density="comfortable"
              :error-messages="errors.dateRange"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="3">
            <v-text-field
              v-model="filters.endDate"
              label="終了日"
              type="date"
              variant="outlined"
              density="comfortable"
            ></v-text-field>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Section 3: Generate Button -->
    <v-card elevation="2" class="mb-4">
      <v-card-text class="pa-4 text-center">
        <v-btn
          color="black"
          variant="elevated"
          size="large"
          @click="handleGenerateReport"
          :loading="isGenerating"
          class="text-none px-8"
        >
          <v-icon start>mdi-chart-bar</v-icon>
          レポート生成
        </v-btn>
      </v-card-text>
    </v-card>

    <!-- Section 4: Preview Area -->
    <v-card v-if="reportData" elevation="2" class="mb-4">
      <v-card-title class="bg-success text-white">
        <v-icon start>mdi-file-document-outline</v-icon>
        レポートプレビュー
      </v-card-title>
      <v-card-text class="pa-6">
        <!-- Preview based on report type -->
        <template v-if="filters.reportType === 'RA_MEETING_STATUS'">
          <!-- RA実施状況レポート Preview -->
          <v-alert type="info" variant="tonal" class="mb-4">
            <div class="text-body-2">
              <strong>レポート種類:</strong> RA実施状況レポート<br />
              <strong>レポート期間:</strong> {{ filters.startDate }} 〜 {{ filters.endDate }}<br />
              <strong>部署:</strong> {{ filters.department }}<br />
              <strong>担当事業所:</strong> {{ filters.branchOffice }}<br />
              <strong>ステータス:</strong> {{ filters.status }}
            </div>
          </v-alert>

          <!-- RA Meeting Status Summary -->
          <v-row class="mb-4">
            <v-col cols="12" md="4">
              <v-card variant="outlined" class="pa-4">
                <div class="text-center">
                  <div class="text-h4 text-primary mb-2">{{ reportData.totalProjects }}</div>
                  <div class="text-body-1">全工事数</div>
                </div>
              </v-card>
            </v-col>
            <v-col cols="12" md="4">
              <v-card
                variant="outlined"
                class="pa-4 cursor-pointer hover-card"
                @click="handleRaMeetingClick('CONDUCTED')"
              >
                <div class="text-center">
                  <div class="text-h4 text-success mb-2">{{ reportData.raMeetingCompleted }}</div>
                  <div class="text-body-1">RAミーティング実施実施済</div>
                </div>
              </v-card>
            </v-col>
            <v-col cols="12" md="4">
              <v-card
                variant="outlined"
                class="pa-4 cursor-pointer hover-card"
                @click="handleRaMeetingClick('NOT_CONDUCTED')"
              >
                <div class="text-center">
                  <div class="text-h4 text-error mb-2">{{ reportData.raMeetingPending }}</div>
                  <div class="text-body-1">RAミーティング実施未実施</div>
                </div>
              </v-card>
            </v-col>
          </v-row>
        </template>

        <template v-else>
          <!-- Default Preview for other report types -->
          <!-- Summary Statistics -->
          <v-row class="mb-4">
            <v-col cols="12" md="4">
              <v-card variant="outlined" class="pa-4">
                <div class="text-center">
                  <div class="text-h4 text-primary mb-2">{{ reportData.totalProjects }}</div>
                  <div class="text-body-1">全工事数</div>
                </div>
              </v-card>
            </v-col>
            <v-col cols="12" md="4">
              <v-card
                variant="outlined"
                class="pa-4 cursor-pointer hover-card"
                @click="handleRaMeetingClick('CONDUCTED')"
              >
                <div class="text-center">
                  <div class="text-h4 text-success mb-2">{{ reportData.raMeetingCompleted }}</div>
                  <div class="text-body-1">RAミーティング実施実施済</div>
                </div>
              </v-card>
            </v-col>
            <v-col cols="12" md="4">
              <v-card
                variant="outlined"
                class="pa-4 cursor-pointer hover-card"
                @click="handleRaMeetingClick('NOT_CONDUCTED')"
              >
                <div class="text-center">
                  <div class="text-h4 text-error mb-2">{{ reportData.raMeetingPending }}</div>
                  <div class="text-body-1">RAミーティング実施未実施</div>
                </div>
              </v-card>
            </v-col>
          </v-row>

          <!-- Additional Metrics (for non-RA Meeting Status reports) -->
          <v-row>
            <v-col cols="12" md="4">
              <v-card variant="outlined" class="pa-4">
                <div class="text-center">
                  <div class="text-h4 text-warning mb-2">{{ reportData.overdueProjects }}</div>
                  <div class="text-body-1">期限超過工事</div>
                </div>
              </v-card>
            </v-col>
            <v-col cols="12" md="4">
              <v-card variant="outlined" class="pa-4">
                <div class="text-center">
                  <div class="text-h4 text-info mb-2">{{ reportData.hazardsIdentified }}</div>
                  <div class="text-body-1">識別された危険源</div>
                </div>
              </v-card>
            </v-col>
            <v-col cols="12" md="4">
              <v-card variant="outlined" class="pa-4">
                <div class="text-center">
                  <div class="text-h4 text-success mb-2">
                    {{ reportData.safetyMeasuresImplemented }}
                  </div>
                  <div class="text-body-1">実施された安全対策</div>
                </div>
              </v-card>
            </v-col>
          </v-row>
        </template>

        <!-- Report Info (v5.7) -->
        <v-alert type="info" variant="tonal" class="mt-4">
          <div class="text-body-2">
            <strong>レポート種類:</strong>
            {{
              REPORT_TYPE_OPTIONS.find((r) => r.value === filters.reportType)?.title ||
              filters.reportType
            }}<br />
            <strong>レポート期間:</strong> {{ filters.startDate }} 〜 {{ filters.endDate }}<br />
            <strong>部署:</strong> {{ filters.department }}<br />
            <strong>担当事業所:</strong> {{ filters.branchOffice }}<br />
            <strong>ステータス:</strong> {{ filters.status }}
          </div>
        </v-alert>
      </v-card-text>
    </v-card>

    <!-- Section 5: Export Options (v5.6) -->
    <v-card v-if="reportData" elevation="2">
      <v-card-title class="bg-grey-lighten-2">
        <v-icon start>mdi-download</v-icon>
        エクスポート
      </v-card-title>
      <v-card-text class="pa-4">
        <div class="d-flex gap-2 justify-center">
          <v-btn
            color="black"
            variant="elevated"
            @click="handleExportExcel"
            :loading="isExporting"
            class="text-none"
          >
            <v-icon start>mdi-file-excel</v-icon>
            Excel出力
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <!-- Empty State -->
    <v-card v-if="!reportData && !isGenerating" elevation="2">
      <v-card-text class="pa-8 text-center text-grey">
        <v-icon size="64" color="grey-lighten-1">mdi-file-chart-outline</v-icon>
        <p class="text-h6 mt-4">レポートを生成してください</p>
        <p class="text-body-2">
          上記のフィルターを設定し、「レポート生成」ボタンをクリックしてください
        </p>
      </v-card-text>
    </v-card>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/safety/safety-report.scss';
</style>
