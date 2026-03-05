<script setup lang="ts">
/**
 * SC-03-05: Step 4 - RA Precondition Table (formerly UI-015)
 * Main view component - Updated to match FR7 specification
 */
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { useStep4Controller } from '../controller/controller'
import { useStepNavigation } from '../../helpers/step-navigation'
import StepIndicator from '../../step1/view/components/StepIndicator.vue'
import ProjectHeader from './components/ProjectHeader.vue'
import PreconditionForm from './components/PreconditionForm.vue'
import ExcelImportDialog from './components/ExcelImportDialog.vue'
import ConfirmationDialog from '@/common/components/ConfirmationDialog.vue'

interface Props {
  readonly?: boolean // Read-only mode for detail view
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false
})

const route = useRoute()
const step4Controller = useStep4Controller()
const { handleStepClick } = useStepNavigation(4)

const {
  preconditionData,
  isLoading,
  isSaving,
  isImporting,
  showImportDialog,
  importPreviewData,
  isDirty,
  showCancelDialog,
  stepIndicators,
  activeSectionForAddRow,
  totalRows
} = storeToRefs(step4Controller)

const {
  initialize,
  addRow,
  updateRow,
  deleteRow,
  downloadTemplate,
  handleFileUpload,
  confirmImport,
  cancelImport,
  handleCheck,
  handleSaveDraft,
  handleBack,
  handleSaveDraftAndNavigate,
  handleDiscardAndNavigate,
  cancelCancelAction,
  handleNext
} = step4Controller

onMounted(() => {
  const projectCode = route.query.projectCode as string
  const raMode = route.query.raMode as string
  if (projectCode && raMode) {
    void initialize(projectCode, raMode)
  } else {
    console.error('Missing projectCode or raMode in query params')
  }
})

const handleFileInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    void handleFileUpload(file)
  }
}
</script>

<template>
  <div class="step4-container">
    <!-- Step Indicator -->
    <StepIndicator
      v-if="!isLoading"
      :steps="stepIndicators"
      :current-step="4"
      @step-click="handleStepClick"
      class="mb-6"
    />

    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold">
          【前提条件表】工事名称 {{ preconditionData.header.projectName }}
        </h1>
        <p class="text-body-2 text-grey-darken-1 mt-1">
          工事コード: {{ preconditionData.projectCode }}
          <span v-if="preconditionData.header.workLocationPillar" class="ml-4">
            柱位置: {{ preconditionData.header.workLocationPillar }}
          </span>
        </p>
      </div>
      <!-- Excel Import (v6.0: fixed at top header) -->
      <v-btn
        v-if="!readonly"
        color="black"
        variant="outlined"
        size="large"
        :disabled="isSaving || isLoading"
        class="text-none position-relative"
      >
        <v-icon start>mdi-file-excel</v-icon>
        システム標準RA アップロード
        <input
          type="file"
          accept=".xlsx,.xls,.csv"
          style="
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            opacity: 0;
            cursor: pointer;
          "
          @change="handleFileInput"
        />
      </v-btn>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <!-- Main Content -->
    <div v-else>
      <!-- Section 2: Project Header (Auto-filled) -->

      <!-- Section 2: Project Header (Auto-filled) -->
      <ProjectHeader :header="preconditionData.header" />

      <!-- Section 3: Precondition Form (Fixed 29 rows) -->
      <PreconditionForm
        :rows="preconditionData.rows"
        :is-loading="isLoading"
        :active-section-for-add-row="activeSectionForAddRow"
        @update-row="updateRow"
        class="mb-4"
      />

      <!-- Section 4: Footer Action Buttons -->
      <v-card v-if="!readonly" elevation="2" class="pa-4 mt-6">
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

          <!-- Right: Excel Import + Check + Save Draft + Next -->
          <div class="d-flex gap-3">
            <!-- Check -->

            <!-- Save Draft -->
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

            <!-- Next -->
            <v-btn
              color="black"
              variant="elevated"
              size="large"
              :disabled="isSaving"
              @click="handleNext"
              class="text-none"
            >
              次へ
              <v-icon end>mdi-arrow-right</v-icon>
            </v-btn>
          </div>
        </div>

        <!-- Dirty indicator -->
        <v-alert v-if="isDirty" type="warning" variant="tonal" density="compact" class="mt-4">
          <v-icon start>mdi-alert</v-icon>
          未保存の変更があります
        </v-alert>
      </v-card>
    </div>

    <!-- Excel Import Dialog (P-08-03: File Import/Export) -->
    <ExcelImportDialog
      v-model="showImportDialog"
      :preview-data="importPreviewData"
      :is-importing="isImporting"
      @confirm="confirmImport"
      @cancel="cancelImport"
    />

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
@use '@/assets/project/step4.scss';
</style>
