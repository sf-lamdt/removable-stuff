<script setup lang="ts">
/**
 * UI-013: Step 2 - Work Schedule
 * Main view component
 */
import { onMounted, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { useStep2Controller } from '../controller/controller'
import { useStepNavigation } from '../../helpers/step-navigation'
import StepIndicator from '../../step1/view/components/StepIndicator.vue'
import CalendarView from './components/CalendarView.vue'
import ConfirmationDialog from '@/common/components/ConfirmationDialog.vue'
import { ROLES } from '@/common/utils/rolePermissions'
import { STORAGE_KEYS } from '@/common/const/constants'
import type { User } from '@/common/entities/user.entities'

const route = useRoute()
const step2Controller = useStep2Controller()
const { handleStepClick } = useStepNavigation(2)

const {
  scheduleData,
  workTasks,
  workScheduleCells,
  isLoading,
  isSaving,
  isDirty,
  errors,
  stepIndicators,
  isValid,
  canProceedToNext,
  showCancelDialog
} = storeToRefs(step2Controller)

const {
  initialize,
  handleSaveDraft,
  handleNext,
  handleBack,
  handleSaveDraftAndNavigate,
  handleDiscardAndNavigate,
  confirmCancel,
  cancelCancelAction,
  handleHandoff, // For CPIC to hand off to CM
  updateTaskName,
  updateTaskPeriod,
  updateTaskTotalQuantity,
  updateWorkerCount,
  addTask,
  removeTask
} = step2Controller

// Get current user role
const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem(STORAGE_KEYS.USER)
  if (!userStr) return null
  try {
    return JSON.parse(userStr) as User
  } catch {
    return null
  }
}

const isCM = computed(() => {
  const user = getCurrentUser()
  return !user?.roles.includes(ROLES.INPUT_USER)
})

const isPIC = computed(() => {
  const user = getCurrentUser()
  return user?.roles.includes(ROLES.INPUT_USER)
})

onMounted(() => {
  const projectCode = route.query.projectCode as string
  if (projectCode) {
    void initialize(projectCode)
  } else {
    console.error('No project code in query params')
  }
})
</script>

<template>
  <div class="step2-container">
    <!-- Step Indicator -->
    <StepIndicator
      v-if="!isLoading"
      :steps="stepIndicators"
      :current-step="2"
      @step-click="handleStepClick"
      class="mb-6"
    />

    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold">作業日程</h1>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <!-- Main Content -->
    <div v-else>
      <!-- Section 2: Calendar View (Gantt Chart) -->
      <CalendarView
        :project-period-text="`${scheduleData.projectPeriod.startDate} ～ ${scheduleData.projectPeriod.endDate}`"
        :project-start-date="scheduleData.projectPeriod.startDate"
        :project-end-date="scheduleData.projectPeriod.endDate"
        :work-tasks="workTasks"
        :work-schedule-cells="workScheduleCells"
        @update-task-name="updateTaskName"
        @update-task-period="updateTaskPeriod"
        @update-task-total-quantity="updateTaskTotalQuantity"
        @update-worker-count="updateWorkerCount"
        @add-task="addTask"
        @remove-task="removeTask"
      />

      <!-- Section 3: Action Buttons -->
      <v-card elevation="2" class="pa-4 mt-6">
        <div class="d-flex justify-space-between align-center">
          <!-- Left: Back -->
          <v-btn
            color="default"
            variant="outlined"
            size="large"
            :disabled="isSaving"
            @click="handleBack"
            class="text-none"
          >
            <v-icon start>mdi-arrow-left</v-icon>
            戻る
          </v-btn>

          <!-- Right: Action buttons -->
          <div class="d-flex gap-3">
            <!-- Save Draft -->
            <v-btn
              color="secondary"
              variant="elevated"
              size="large"
              :loading="isSaving"
              :disabled="!isValid || isSaving"
              @click="handleSaveDraft"
              class="text-none"
            >
              <v-icon start>mdi-content-save</v-icon>
              一時保存
            </v-btn>

            <!-- Handoff (CPIC only) -->
            <v-btn
              v-if="isPIC"
              color="primary"
              variant="elevated"
              size="large"
              :disabled="!isValid || isSaving"
              @click="handleHandoff"
              class="text-none"
            >
              <v-icon start>mdi-account-arrow-right</v-icon>
              工事責任者へ引継ぐ
            </v-btn>

            <!-- Next (CM only) -->
            <v-btn
              v-if="isCM"
              color="black"
              variant="elevated"
              size="large"
              :disabled="!canProceedToNext"
              @click="handleNext"
              class="text-none"
            >
              次へ
              <v-icon end>mdi-arrow-right</v-icon>
            </v-btn>

            <!-- Next (PIC - disabled with tooltip) -->
            <!-- <v-tooltip v-else-if="isPIC" text="工事責任者のみ次のステップに進めます" location="top">
              <template #activator="{ props: tooltipProps }">
                <div v-bind="tooltipProps" style="display: inline-block; cursor: not-allowed">
                  <v-btn color="black" variant="elevated" size="large" disabled class="text-none">
                    次へ
                    <v-icon end>mdi-arrow-right</v-icon>
                  </v-btn>
                </div>
              </template>
            </v-tooltip> -->
          </div>
        </div>

        <!-- Dirty indicator -->
        <v-alert v-if="isDirty" type="warning" variant="tonal" density="compact" class="mt-4">
          <v-icon start>mdi-alert</v-icon>
          未保存の変更があります
        </v-alert>

        <!-- Error messages -->
        <v-alert v-if="errors.general" type="error" variant="tonal" density="compact" class="mt-4">
          {{ errors.general }}
        </v-alert>
      </v-card>
    </div>

    <!-- Confirmation Dialog for Back Navigation (Unsaved Changes) -->
    <!-- Variant B: Unsaved Changes (when isDirty) -->
    <ConfirmationDialog
      v-if="isDirty"
      v-model="showCancelDialog"
      variant="unsaved-changes"
      @save-draft="handleSaveDraftAndNavigate"
      @discard="handleDiscardAndNavigate"
      @cancel="cancelCancelAction"
    />
    <!-- Variant A: Generic (when not dirty - fallback for other actions) -->
    <ConfirmationDialog
      v-else
      v-model="showCancelDialog"
      action-name="クリア"
      message="すべての作業日程データをクリアしてもよろしいですか？"
      ok-text="OK"
      cancel-text="キャンセル"
      :dangerous="true"
      @confirm="confirmCancel"
      @cancel="cancelCancelAction"
    />
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/step2.scss';
</style>
