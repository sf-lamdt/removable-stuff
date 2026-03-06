<script setup lang="ts">
/**
 * SC-03-02: Step 1 - Project Basic Info (formerly UI-012)
 * Main view component
 */
import { onMounted, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useStep1Controller } from '../controller/controller'
import { useStepNavigation } from '../../helpers/step-navigation'
import StepIndicator from './components/StepIndicator.vue'
import ProjectBasicForm from './components/ProjectBasicForm.vue'
import ConfirmationDialog from '@/common/components/ConfirmationDialog.vue'
import { ROLES } from '@/common/utils/rolePermissions'
import { STORAGE_KEYS } from '@/common/const/constants'
import type { User } from '@/common/entities/user.entities'

const step1Controller = useStep1Controller()
const { handleStepClick } = useStepNavigation(1)

const {
  formData,
  isLoading,
  isSaving,
  saveSuccess,
  errors,
  isDirty,
  mode,
  stepIndicators,
  customerOptions,
  locationOptions,
  salesGroupOptions,
  salesPersonOptions,
  constructionManagerOptions,
  emergencyContactFormOptions,
  workerListTypeOptions,
  workInstructionsTypeOptions,
  companySpecifiedFormOptions,
  isValid,
  canProceedToNext,
  showCancelDialog,
  lockedFields,
  newVersion
} = storeToRefs(step1Controller)

const {
  initialize,
  handleSaveDraft,
  handleHandoff,
  handleNext,
  handleCancel,
  confirmCancel,
  cancelCancelAction,
  updateField
} = step1Controller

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

const isPIC = computed(() => {
  const user = getCurrentUser()
  return user?.roles.includes(ROLES.INPUT_USER)
})

// Handler for save-draft from unsaved changes dialog
const handleSaveDraftAndNavigate = async () => {
  await handleSaveDraft()
  // After saving, navigate back
  confirmCancel()
}

// Handler for discard from unsaved changes dialog
const handleDiscardAndNavigate = () => {
  confirmCancel()
}

onMounted(() => {
  void initialize()
})
</script>

<template>
  <div class="step1-container">
    <!-- Step Indicator -->
    <StepIndicator
      v-if="!isLoading"
      :steps="stepIndicators"
      :current-step="1"
      @step-click="handleStepClick"
      class="mb-6"
    />

    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold">工事情報</h1>
        <p v-if="mode === 'copy'" class="text-body-2 text-grey-darken-1 mt-1">
          複製モード: {{ formData.projectCode }}
        </p>
        <p v-if="mode === 'version'" class="text-body-2 text-grey-darken-1 mt-1">
          バージョン編集 (v{{ newVersion }})
        </p>
      </div>

      <!-- Project Code Display -->
      <div class="d-flex align-center gap-2">
        <!-- Mode Badge -->
        <v-chip v-if="mode === 'copy'" color="grey" variant="flat">
          <v-icon start>mdi-content-copy</v-icon>
          複製モード
        </v-chip>
        <v-chip v-if="mode === 'version'" color="black" variant="flat">
          <v-icon start>mdi-file-document-edit</v-icon>
          バージョン編集 (v{{ newVersion }})
        </v-chip>

        <!-- Project Code Badge -->
        <v-chip color="primary" variant="tonal" size="large">
          <v-icon start>mdi-identifier</v-icon>
          工事コード: {{ formData.projectCode || '(自動採番)' }}
        </v-chip>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <!-- Main Content -->
    <div v-else>
      <!-- Warning Banner for Version Edit Mode (v5.6) -->
      <v-alert v-if="mode === 'version'" type="warning" variant="tonal" prominent class="mb-4">
        <template v-slot:prepend>
          <v-icon size="large">mdi-alert</v-icon>
        </template>
        <div class="text-h6 mb-2">⚠️ 承認済み工事の編集は新バージョンを作成します</div>
        <p class="text-body-1">
          現在のバージョン: v{{ newVersion - 1 }} → 編集後: v{{ newVersion }}
          (承認後にバージョン確定)
        </p>
        <p class="text-body-2 mt-3">
          <v-icon size="small">mdi-lock</v-icon>
          <strong>編集不可の項目:</strong> 工事コード、工事担当者、工事責任者、客先注文番号
        </p>
        <p class="text-body-2 mt-1">
          <v-icon size="small">mdi-check</v-icon>
          <strong>編集可能:</strong> 工事名称、工事期間、請負金額、作業場所、リスク管理フラグ
        </p>
      </v-alert>

      <!-- Section 2: Form Fields (P-08-01: Form Entry) -->
      <ProjectBasicForm
        :form-data="formData"
        :errors="errors"
        :customer-options="customerOptions"
        :location-options="locationOptions"
        :sales-group-options="salesGroupOptions"
        :sales-person-options="salesPersonOptions"
        :construction-manager-options="constructionManagerOptions"
        :emergency-contact-form-options="emergencyContactFormOptions"
        :worker-list-type-options="workerListTypeOptions"
        :work-instructions-type-options="workInstructionsTypeOptions"
        :company-specified-form-options="companySpecifiedFormOptions"
        :is-loading="isLoading"
        :locked-fields="lockedFields"
        @update:field="updateField"
      />

      <!-- Section 3: Action Buttons -->
      <v-card elevation="2" class="pa-4 mt-6">
        <div class="d-flex justify-space-between align-center">
          <!-- Left: Cancel -->
          <v-btn
            color="default"
            variant="outlined"
            size="large"
            :disabled="isSaving"
            @click="handleCancel"
            class="text-none"
          >
            <v-icon start>mdi-arrow-left</v-icon>
            戻る
          </v-btn>

          <!-- Right: Save Draft + Next (+ Handoff for CPIC) -->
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

            <!-- Next -->
            <v-btn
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
          </div>
        </div>

        <!-- Dirty indicator -->
        <v-alert
          v-if="isDirty && !saveSuccess"
          type="warning"
          variant="tonal"
          density="compact"
          class="mt-4"
        >
          <v-icon start>mdi-alert</v-icon>
          未保存の変更があります
        </v-alert>

        <!-- Save success indicator -->
        <v-alert v-if="saveSuccess" type="success" variant="tonal" density="compact" class="mt-4">
          <v-icon start>mdi-check-circle</v-icon>
          一時保存しました
        </v-alert>
      </v-card>
    </div>

    <!-- Confirmation Dialog for Cancel Action -->
    <!-- Variant B: Unsaved Changes (when isDirty) -->
    <ConfirmationDialog
      v-if="isDirty"
      v-model="showCancelDialog"
      variant="unsaved-changes"
      @save-draft="handleSaveDraftAndNavigate"
      @discard="handleDiscardAndNavigate"
      @cancel="cancelCancelAction"
    />
    <!-- Variant A: Generic (when not dirty - fallback) -->
    <ConfirmationDialog
      v-else
      v-model="showCancelDialog"
      action-name="キャンセル"
      message="入力内容が保存されていません。破棄してもよろしいですか？"
      ok-text="OK"
      cancel-text="キャンセル"
      :dangerous="true"
      @confirm="confirmCancel"
      @cancel="cancelCancelAction"
    />
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/step1.scss';
</style>
