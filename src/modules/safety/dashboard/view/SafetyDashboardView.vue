<script setup lang="ts">
/**
 * UI-040: Safety Dashboard
 * Main view component
 */
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { STORAGE_KEYS } from '@/common/const/constants'
import { canCreateProject, isGA } from '@/common/utils/rolePermissions'
import type { User } from '@/common/entities/user.entities'
import { useSafetyDashboardController } from '../controller/controller'
import { TABLE_HEADERS, RISK_FLAGS, RISK_FLAG_LABELS } from '../consts/dashboard.constants'
import type { SafetyProjectItem, RiskFlag } from '../entities/entities'

const router = useRouter()
const dashboardController = useSafetyDashboardController()

// Get user from localStorage
const currentUser = computed<User | null>(() => {
  const userStr = localStorage.getItem(STORAGE_KEYS.USER)
  if (!userStr) return null
  try {
    return JSON.parse(userStr) as User
  } catch {
    return null
  }
})

const userName = computed(() => currentUser.value?.fullName || null)

// Destructure methods directly (not refs)
const { load, handleRAMeetingClick, toggleRiskFlag } = dashboardController

// Access refs directly from controller to maintain reactivity
const raMeetingStatus = dashboardController.raMeetingStatus
const filteredProjects = dashboardController.filteredProjects
const selectedRiskFlags = dashboardController.selectedRiskFlags
const isLoading = dashboardController.isLoading

const raMeetingNotConducted = computed(() => raMeetingStatus.value?.notConducted ?? 0)

// v6.3: New project creation forbidden for GA
const userCanCreate = computed(() => canCreateProject())
const userIsGA = computed(() => isGA())

onMounted(() => {
  void load()
})

const formatRiskFlags = (flags: RiskFlag[]): string => {
  return flags.map((flag) => RISK_FLAG_LABELS[flag]).join(', ')
}

// Handle row click (v6.0: row click -> UI-018(Project Detail))
const handleProjectRowClick = (project: SafetyProjectItem) => {
  router.push({
    name: ROUTE_NAMES.UI_016,
    params: { projectCode: project.code },
    query: { from: 'dashboard' }
  })
}

// Handle create new project
const handleCreateNew = () => {
  router.push({ name: ROUTE_NAMES.UI_012 })
}
</script>

<template>
  <div class="safety-dashboard-container">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-4">
      <h1 class="text-h4 font-weight-bold">安全管理ダッシュボード</h1>
      <v-btn
        v-if="userCanCreate && !userIsGA"
        color="black"
        variant="elevated"
        class="text-none"
        prepend-icon="mdi-plus"
        @click="handleCreateNew"
      >
        新規作成
      </v-btn>
    </div>

    <!-- Welcome -->
    <p v-if="userName" class="text-h6 mb-6">こんにちは、{{ userName }}さん</p>

    <!-- RAミーティング状況 (v6.2+) -->
    <section class="mb-8">
      <h2 class="text-h5 font-weight-bold mb-4">【RAミーティング状況】</h2>
      <v-row>
        <v-col cols="12" sm="6" md="4" lg="3">
          <v-card
            elevation="2"
            class="pa-4"
            role="button"
            tabindex="0"
            @click="handleRAMeetingClick"
            @keydown.enter="handleRAMeetingClick"
            @keydown.space.prevent="handleRAMeetingClick"
          >
            <div class="text-subtitle-1 font-weight-bold mb-2">未実施</div>
            <div class="d-flex align-center">
              <div class="text-h4 font-weight-bold mr-2">{{ raMeetingNotConducted }}件</div>
              <v-icon color="red" size="small">mdi-circle</v-icon>
            </div>
            <div class="text-body-2 text-grey-darken-1 mt-1">承認後・開始前</div>
          </v-card>
        </v-col>
      </v-row>
    </section>

    <!-- 処理中の工事一覧 -->
    <section class="mb-8">
      <h2 class="text-h5 font-weight-bold mb-4">
        【処理中の工事】 {{ filteredProjects?.length ?? 0 }}件
      </h2>
      <v-card elevation="2" class="pa-4">
        <div class="text-body-2 mb-4 text-grey-darken-1">
          Filter: 作業開始2週間前 ～ 作業終了予定日
        </div>

        <!-- Risk Flag Filters -->
        <div class="mb-4">
          <div class="text-body-2 font-weight-medium mb-2">リスク管理フラグ:</div>
          <v-row>
            <v-col
              v-for="riskFlag in RISK_FLAGS"
              :key="riskFlag.key"
              cols="12"
              sm="6"
              md="4"
              lg="3"
            >
              <v-checkbox
                :model-value="selectedRiskFlags?.has(riskFlag.key) ?? false"
                :label="riskFlag.label"
                density="compact"
                hide-details
                @update:model-value="toggleRiskFlag(riskFlag.key)"
              />
            </v-col>
            <v-col cols="12" sm="6" md="4" lg="3">
              <v-checkbox
                :model-value="selectedRiskFlags?.has('ten_or_more_workers') ?? false"
                label="作業者数10人以上/日"
                density="compact"
                hide-details
                @update:model-value="toggleRiskFlag('ten_or_more_workers')"
              />
            </v-col>
          </v-row>
        </div>

        <v-data-table
          :headers="TABLE_HEADERS"
          :items="filteredProjects"
          :items-per-page="10"
          :loading="isLoading"
          class="elevation-0"
          @click:row="
            (_event: Event, context: { item: SafetyProjectItem }) =>
              handleProjectRowClick(context.item)
          "
        >
          <!-- RA Meeting slot -->
          <template v-slot:[`item.raMeeting`]="{ item }">
            <div class="d-flex align-center">
              <v-icon v-if="item.raMeeting === '未実施'" size="small" color="red" class="mr-1">
                mdi-circle
              </v-icon>
              <v-icon v-else size="small" color="green" class="mr-1">mdi-circle</v-icon>
              <span>{{ item.raMeeting }}</span>
            </div>
          </template>

          <!-- Start Date slot -->
          <template v-slot:[`item.startDate`]="{ item }">
            <div>{{ item.startDate }}</div>
          </template>

          <!-- Status slot -->
          <template v-slot:[`item.status`]="{ item }">
            <v-chip color="black" size="small" variant="outlined">
              {{ item.status }}
            </v-chip>
          </template>

          <!-- Risk Flags slot -->
          <template v-slot:[`item.riskFlags`]="{ item }">
            <div class="text-body-2">{{ formatRiskFlags(item.riskFlags) }}</div>
          </template>
        </v-data-table>
      </v-card>
    </section>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/safety/safety-dashboard-view.scss';
</style>
