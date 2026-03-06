<script setup lang="ts">
/**
 * SC-03-06: Step 5 - RA Hazard Analysis (formerly UI-016)
 * Main view component - Updated to match FR8 specification
 */
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { useStep5Controller } from '../controller/controller'
import { useStepNavigation } from '../../helpers/step-navigation'
import StepIndicator from '../../step1/view/components/StepIndicator.vue'
import WorkProcessBlock from './components/WorkProcessBlock.vue'
import HazardSelectionDialog from './components/HazardSelectionDialog.vue'
import MitigationSelectionDialog from './components/MitigationSelectionDialog.vue'
import ConfirmationDialog from '@/common/components/ConfirmationDialog.vue'

interface Props {
  readonly?: boolean // Read-only mode for detail view
}

withDefaults(defineProps<Props>(), {
  readonly: false
})

const route = useRoute()
const step5Controller = useStep5Controller()
const { handleStepClick } = useStepNavigation(5)

const {
  hazardData,
  isLoading,
  isSaving,
  isDirty,
  showCancelDialog,
  stepIndicators,
  showHazardSelectionDialog,
  showMitigationSelectionDialog,
  currentSelectionValue,
  errors
} = storeToRefs(step5Controller)

const {
  initialize,
  addWorkProcess,
  updateWorkProcess,
  clearWorkProcess,
  deleteWorkProcess,
  openHazardSelection,
  openMitigationSelection,
  confirmHazardSelection,
  confirmMitigationSelection,
  updateHazardRow,
  copyHazardRow,
  copyMitigationRow,
  validate,
  handleSaveDraft,
  handleBack,
  handleSaveDraftAndNavigate,
  handleDiscardAndNavigate,
  cancelCancelAction,
  handleSubmit
} = step5Controller

onMounted(() => {
  const projectCode = route.query.projectCode as string
  const raMode = route.query.raMode as string
  if (projectCode && raMode) {
    void initialize(projectCode, raMode)
  } else {
    console.error('Missing projectCode or raMode in query params')
  }
})

const handleCheck = () => {
  if (validate()) {
    alert('✓ 全ての入力内容は正常です')
  } else {
    alert('⚠ 入力内容に不備があります')
  }
}
</script>

<template>
  <div class="step5-container">
    <!-- Step Indicator -->
    <StepIndicator
      v-if="!isLoading"
      :steps="stepIndicators"
      :current-step="5"
      @step-click="handleStepClick"
      class="mb-6"
    />

    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold">作業工程のリスクアセスメント記録表</h1>
        <p class="text-body-2 text-grey-darken-1 mt-1">
          工事コード: {{ hazardData.projectCode }}
          <span v-if="hazardData.workLocationPillar" class="ml-4">
            柱位置: {{ hazardData.workLocationPillar }}
          </span>
        </p>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <!-- Main Content -->
    <div v-else>
      <!-- Section 2: Work Process Blocks -->
      <div v-if="hazardData.workProcesses.length === 0" class="text-center pa-12">
        <v-icon size="80" color="grey">mdi-table-off</v-icon>
        <p class="text-h6 mt-4">作業工程がありません</p>
        <p class="text-body-2 text-grey mb-4">
          「作業工程追加」ボタンから作業工程を追加してください
        </p>
      </div>

      <div v-else class="work-processes-wrapper mb-4">
        <WorkProcessBlock
          v-for="(process, index) in hazardData.workProcesses"
          :key="process.id"
          :work-process="process"
          :process-index="index"
          @update-process-name="(name) => updateWorkProcess(process.id, name)"
          @clear-process="clearWorkProcess(process.id)"
          @delete-process="deleteWorkProcess(process.id)"
          @open-hazard-selection="(rowId) => openHazardSelection(process.id, rowId)"
          @open-mitigation-selection="(rowId) => openMitigationSelection(process.id, rowId)"
          @update-hazard-row="
            (rowId, field, value) => updateHazardRow(process.id, rowId, field, value)
          "
          @copy-hazard-row="(targetRowId, sourceRowId) => copyHazardRow(process.id, targetRowId, sourceRowId)"
          @copy-mitigation-row="(targetRowId, sourceRowId) => copyMitigationRow(process.id, targetRowId, sourceRowId)"
        />
      </div>

      <!-- Section 3: Action Buttons -->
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

          <!-- Right: Add Work Process + Check + Save Draft + Next -->
          <div class="d-flex gap-3">
            <!-- Add Work Process -->
            <v-btn
              color="black"
              variant="elevated"
              size="large"
              :disabled="isSaving"
              @click="addWorkProcess"
              class="text-none"
            >
              作業工程追加
            </v-btn>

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
              @click="handleSubmit"
              class="text-none"
            >
              次へ
              <v-icon end>mdi-arrow-right</v-icon>
            </v-btn>
          </div>
        </div>

        <!-- Error Messages -->
        <v-alert
          v-if="Object.keys(errors).length > 0"
          type="error"
          variant="tonal"
          density="compact"
          class="mt-4"
        >
          <v-icon start>mdi-alert-circle</v-icon>
          <div v-for="(error, key) in errors" :key="key">
            {{ error }}
          </div>
        </v-alert>

        <!-- Dirty indicator -->
        <v-alert v-else-if="isDirty" type="warning" variant="tonal" density="compact" class="mt-4">
          <v-icon start>mdi-alert</v-icon>
          未保存の変更があります
        </v-alert>
      </v-card>
    </div>

    <!-- Hazard Selection Dialog (DL-03-05: Hazard Selection Popup - formerly UI-DLG-005) -->
    <HazardSelectionDialog
      v-model="showHazardSelectionDialog"
      :current-value="currentSelectionValue"
      @confirm="confirmHazardSelection"
    />

    <!-- Mitigation Selection Dialog (DL-03-06: Mitigation Selection Popup - formerly UI-DLG-012) -->
    <MitigationSelectionDialog
      v-model="showMitigationSelectionDialog"
      :current-value="currentSelectionValue"
      @confirm="confirmMitigationSelection"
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
@use '@/assets/project/step5.scss';
</style>
