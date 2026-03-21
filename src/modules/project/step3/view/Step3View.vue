<script setup lang="ts">
/**
 * SC-03-04: Step 3 - RA Mode Decision (formerly UI-014)
 * Main view component
 */
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { useStep3Controller } from '../controller/controller'
import { useStepNavigation } from '../../helpers/step-navigation'
import StepIndicator from '../../step1/view/components/StepIndicator.vue'
import ProjectSummary from './components/ProjectSummary.vue'
import RAModeSelector from './components/RAModeSelector.vue'
import SimpleRAFileUpload from './components/SimpleRAFileUpload.vue'
import ConfirmationDialog from '@/common/components/ConfirmationDialog.vue'

interface Props {
  readonly?: boolean // Read-only mode for detail view
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false
})

const route = useRoute()
const step3Controller = useStep3Controller()
const { handleStepClick } = useStepNavigation(3)

const {
  raModeData,
  projectSummary,
  isLoading,
  isSaving,
  isDirty,
  showCancelDialog,
  stepIndicators,
  raModeOptions,
  isValid
} = storeToRefs(step3Controller)

const {
  initialize,
  updateProjectSummary,
  selectRAMode,
  handleFileSelect,
  handleFileRemove,
  handleBack,
  handleSaveDraftAndNavigate,
  handleDiscardAndNavigate,
  cancelCancelAction,
  handleSaveDraft,
  handleNext
} = step3Controller

onMounted(() => {
  const projectCode = route.query.projectCode as string
  if (projectCode) {
    void initialize(projectCode)
  } else {
    console.error('No project code in query params')
  }
})

const getNextStepText = () => {
  if (!raModeData.value.raMode) return '次へ'

  if (raModeData.value.raMode === 'FULL_RA') {
    return '次へ'
  } else {
    // CUSTOMER_FILE
    return '申請へ'
  }
}
</script>

<template>
  <div class="step3-container">
    <!-- Step Indicator -->
    <StepIndicator
      v-if="!isLoading"
      :steps="stepIndicators"
      :current-step="3"
      @step-click="handleStepClick"
      class="mb-6"
    />

    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold">RA方式の選択</h1>
        <p class="text-body-2 text-grey-darken-1 mt-1">
          工事コード: {{ raModeData.projectCode }}
          <span v-if="projectSummary?.workLocationPillar" class="ml-4">
            柱位置: {{ projectSummary.workLocationPillar }}
          </span>
        </p>
      </div>

      <!-- Mode Badge -->
      <v-chip
        v-if="raModeData.raMode"
        :color="raModeData.raMode === 'CUSTOMER_FILE' ? 'secondary' : 'primary'"
        variant="flat"
      >
        <v-icon start>mdi-shield-check</v-icon>
        {{ raModeData.raMode === 'FULL_RA' ? '本格RA' : '簡易RA' }}
      </v-chip>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <!-- Main Content -->
    <div v-else>
      <!-- Section 2: Project Summary (Editable) -->
      <ProjectSummary
        :summary="projectSummary"
        :editable="!readonly"
        @update="updateProjectSummary"
        class="mb-6"
      />

      <!-- Section 3: RA Mode Selection (Radio Buttons) -->
      <RAModeSelector
        :selected-mode="raModeData.raMode"
        :options="raModeOptions"
        @select="selectRAMode"
        class="mb-6"
      />

      <!-- Section 3.5: File Upload for CUSTOMER_FILE (P-03-03: Simple RA File Upload) -->
      <SimpleRAFileUpload
        v-if="raModeData.raMode === 'CUSTOMER_FILE'"
        :uploaded-file="raModeData.uploadedFile || null"
        @file-selected="handleFileSelect"
        @file-removed="handleFileRemove"
        class="mb-6"
      />

      <!-- Section 4: Action Buttons -->
      <v-card v-if="!readonly" elevation="2" class="pa-4">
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

          <!-- Center: Save Draft -->
          <v-btn
            color="secondary"
            variant="elevated"
            size="large"
            :loading="isSaving"
            :disabled="isSaving"
            @click="handleSaveDraft"
            class="text-none"
          >
            <v-icon start>mdi-content-save</v-icon>
            一時保存
          </v-btn>

          <!-- Right: Next/Submit -->
          <v-btn
            color="black"
            variant="elevated"
            size="large"
            :disabled="!isValid || isSaving"
            @click="handleNext"
            class="text-none"
          >
            {{ getNextStepText() }}
            <v-icon end>mdi-arrow-right</v-icon>
          </v-btn>
        </div>

        <!-- Section 5: Flow Indicator Message (Fix #6) -->
        <v-alert
          v-if="raModeData.raMode === 'FULL_RA'"
          type="info"
          variant="tonal"
          density="compact"
          class="mt-4"
        >
          <v-icon start>mdi-information</v-icon>
          <strong>次のステップ:</strong> Step 4 → Step 5 → 申請確認
        </v-alert>

        <v-alert
          v-else-if="raModeData.raMode === 'CUSTOMER_FILE'"
          type="info"
          variant="tonal"
          density="compact"
          class="mt-4"
        >
          <v-icon start>mdi-information</v-icon>
          Step 4-5はスキップされ、直接申請確認画面に進みます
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
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/step3.scss';
</style>
