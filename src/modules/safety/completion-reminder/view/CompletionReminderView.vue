<script setup lang="ts">
/**
 * UI-042: Completion Reminders (FR21) - v5.6
 * Main view component with filters
 */
import { onMounted, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useCompletionReminderController } from '../controller/controller'
import { OVERDUE_PROJECTS_HEADERS } from '../consts/reminder.constants'
import { ROUTE_NAMES } from '@/common/const/routes'
import { ref } from 'vue'
import { useGoBack } from '@/common/composables/useGoBack'

const router = useRouter()
const reminderController = useCompletionReminderController()

const { overdueProjects, selectedProjects, emailTemplate, isLoading, isSending, filters } =
  storeToRefs(reminderController)

const {
  initialize,
  toggleProjectSelection,
  toggleSelectAll,
  handleSendReminders,
  applyFilters,
  resetFilters
} = reminderController

const allSelected = computed(() => {
  return (
    overdueProjects.value.length > 0 &&
    overdueProjects.value.every((p) => selectedProjects.value.includes(p.code))
  )
})

// Collapsible state (v6.0)
const isEmailPreviewExpanded = ref(false) // Default: Collapsed

const { goBack: handleBack } = useGoBack(ROUTE_NAMES.UI_040)

const handleProjectClick = (projectCode: string) => {
  router.push({
    name: ROUTE_NAMES.UI_016,
    params: { projectCode }
  })
}

onMounted(() => {
  void initialize()
})
</script>

<template>
  <div class="completion-reminder-container">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold">完了督促</h1>
        <p class="text-body-2 text-grey-darken-1 mt-1">
          工事終了日を過ぎた工事に督促メールを送信します
        </p>
      </div>
      <!-- <v-btn color="default" variant="outlined" @click="handleBack" class="text-none">
        <v-icon start>mdi-arrow-left</v-icon>
        戻る
      </v-btn> -->
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <div v-else>
      <!-- Section 1: Filters (v5.6) -->
      <v-card elevation="2" class="mb-4">
        <v-card-title>
          <v-icon start>mdi-filter</v-icon>
          フィルター
        </v-card-title>
        <v-card-text>
          <v-row>
            <!-- 工事終了日 (v5.7: single date, not range) -->
            <v-col cols="12" md="3">
              <v-text-field
                v-model="filters.endDate"
                label="工事終了日"
                type="date"
                variant="outlined"
                density="compact"
                hide-details
                hint="この日付以前に終了予定の工事を抽出します"
                persistent-hint
              ></v-text-field>
            </v-col>

            <!-- 担当事業所 (Branch Office) -->
            <!-- <v-col cols="12" md="3">
              <v-select
                v-model="filters.branchOffice"
                label="担当事業所"
                :items="[
                  { title: '全て', value: 'ALL' },
                  { title: '東京本社', value: 'TOKYO' },
                  { title: '大阪支社', value: 'OSAKA' },
                  { title: '名古屋支社', value: 'NAGOYA' }
                ]"
                variant="outlined"
                density="compact"
                hide-details
              ></v-select>
            </v-col> -->

            <!-- 部署 (Department) -->
            <v-col cols="12" md="3">
              <v-select
                v-model="filters.department"
                label="部署"
                :items="[
                  { title: '全て', value: 'ALL' },
                  { title: '電気部', value: 'ELECTRIC' },
                  { title: '設備部', value: 'FACILITY' },
                  { title: '保守部', value: 'MAINTENANCE' }
                ]"
                variant="outlined"
                density="compact"
                hide-details
              ></v-select>
            </v-col>

            <!-- Action Buttons -->
            <v-col cols="12" md="3">
              <div class="d-flex gap-2">
                <v-btn
                  color="black"
                  variant="elevated"
                  @click="applyFilters"
                  class="text-none"
                  block
                >
                  <v-icon start>mdi-magnify</v-icon>
                  検索
                </v-btn>
              </div>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>

      <!-- Section 2: Overdue Projects List with Checkboxes -->
      <v-card elevation="2" class="mb-4">
        <v-card-title class="bg-black text-white">
          <v-icon start>mdi-alert-circle</v-icon>
          期限超過工事一覧 ({{ overdueProjects.length }} 件)
        </v-card-title>
        <v-card-text class="pa-0">
          <v-table hover>
            <thead>
              <tr>
                <th style="width: 50px">
                  <v-checkbox
                    :model-value="allSelected"
                    @update:model-value="(value: boolean | null) => toggleSelectAll(value ?? false)"
                    hide-details
                  ></v-checkbox>
                </th>
                <th
                  v-for="header in OVERDUE_PROJECTS_HEADERS.slice(1)"
                  :key="header.key"
                  :style="{ width: header.width }"
                >
                  {{ header.title }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="project in overdueProjects"
                :key="project.code"
                @click="handleProjectClick(project.code)"
                class="cursor-pointer"
              >
                <td @click.stop>
                  <v-checkbox
                    :model-value="selectedProjects.includes(project.code)"
                    @update:model-value="() => toggleProjectSelection(project.code)"
                    hide-details
                  ></v-checkbox>
                </td>
                <td class="font-weight-bold">{{ project.code }}</td>
                <td>{{ project.name }}</td>
                <td>{{ project.constructionManager }}</td>
                <td>{{ project.completionDate }}</td>
                <td>
                  <v-chip :color="project.daysOverdue > 10 ? 'error' : 'warning'" size="small">
                    {{ project.daysOverdue }} 日経過
                  </v-chip>
                </td>
                <td>{{ project.branchOffice }}</td>
              </tr>
              <tr v-if="overdueProjects.length === 0">
                <td :colspan="7" class="text-center pa-8 text-grey">
                  <v-icon size="64" color="grey">mdi-check-circle</v-icon>
                  <p class="mt-4">期限超過の工事はありません</p>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-card-text>
      </v-card>

      <!-- Section 3: Email Template Preview -->
      <v-card elevation="2" class="mb-4">
        <v-card-title
          class="bg-grey-darken-1 text-white d-flex justify-space-between align-center cursor-pointer"
          @click="isEmailPreviewExpanded = !isEmailPreviewExpanded"
        >
          <div class="d-flex align-center">
            <v-icon start>mdi-email-outline</v-icon>
            メールテンプレートプレビュー
          </div>
          <v-icon>
            {{ isEmailPreviewExpanded ? 'mdi-chevron-up' : 'mdi-chevron-down' }}
          </v-icon>
        </v-card-title>
        <v-expand-transition>
          <v-card-text v-show="isEmailPreviewExpanded" class="pa-4">
            <v-textarea
              v-model="emailTemplate"
              variant="outlined"
              rows="12"
              readonly
              class="email-preview"
            ></v-textarea>
            <v-alert type="info" variant="tonal" density="compact" class="mt-4">
              <v-icon start>mdi-information</v-icon>
              <div class="text-body-2">
                <strong>使用可能な変数:</strong><br />
                {工事コード}, {工事名称}, {工事責任者}, {完了予定日}, {超過日数}
              </div>
            </v-alert>
          </v-card-text>
        </v-expand-transition>
      </v-card>

      <!-- Section 4: Send Button -->
      <v-card elevation="2" class="pa-4">
        <div class="d-flex justify-space-between align-center">
          <div>
            <span class="text-h6">選択: {{ selectedProjects.length }} 件</span>
            <p v-if="selectedProjects.length > 0" class="text-body-2 text-grey mt-1">
              {{ selectedProjects.length }}件のプロジェクトに督促メールを送信します
            </p>
            <p v-else class="text-body-2 text-grey mt-1">送信する工事を選択してください</p>
          </div>
          <v-btn
            color="black"
            variant="elevated"
            size="large"
            @click="handleSendReminders"
            :loading="isSending"
            :disabled="selectedProjects.length === 0"
            class="text-none"
          >
            <v-icon start>mdi-email-send</v-icon>
            督促メール送信
          </v-btn>
        </div>
      </v-card>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/safety/completion-reminder-view.scss';
</style>
