<script setup lang="ts">
/**
 * UI-019: Edit Draft/Awaiting/Rejected Project (FR3, FR5, FR16)
 * Main edit view with embedded step workflow and role-based access (v5.6)
 */
import { onMounted, ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useEditProjectController } from '../controller/controller'
import { useUserStore } from '@/stores/user'
import { ROUTE_NAMES } from '@/common/const/routes'
import StepIndicator from '../../step1/view/components/StepIndicator.vue'
import ProjectBasicForm from '../../step1/view/components/ProjectBasicForm.vue'
import CalendarView from '../../step2/view/components/CalendarView.vue'
import RAModeSelector from '../../step3/view/components/RAModeSelector.vue'
import ProjectSummary from '../../step3/view/components/ProjectSummary.vue'
import SimpleRAFileUpload from '../../step3/view/components/SimpleRAFileUpload.vue'
import ProjectHeader from '../../step4/view/components/ProjectHeader.vue'
import PreconditionForm from '../../step4/view/components/PreconditionForm.vue'
import WorkProcessBlock from '../../step5/view/components/WorkProcessBlock.vue'
import { useStep1Controller } from '../../step1/controller/controller'
import { useStep2Controller } from '../../step2/controller/controller'
import { useStep3Controller } from '../../step3/controller/controller'
import { useStep4Controller } from '../../step4/controller/controller'
import { useStep5Controller } from '../../step5/controller/controller'

const route = useRoute()
const router = useRouter()
const editController = useEditProjectController()
const userStore = useUserStore()

const {
  projectData,
  projectStatus,
  rejectionInfo,
  isRejected,
  currentStep,
  stepIndicators,
  getEditableSteps
} = storeToRefs(editController)

const {
  handleStepClick,
  handleNext,
  handleBack: controllerHandleBack,
  saveDraft: controllerSaveDraft,
  handoffToCM: controllerHandoffToCM,
  resubmit: controllerResubmit
} = editController

// Step controllers
const step1Controller = useStep1Controller()
const step2Controller = useStep2Controller()
const step3Controller = useStep3Controller()
const step4Controller = useStep4Controller()
const step5Controller = useStep5Controller()

// Get step2 data for CalendarView
const { workTasks, workScheduleCells } = storeToRefs(step2Controller)

const isLoading = ref(true)
const showResubmissionDialog = ref(false)
const resubmissionExplanation = ref('')
const isSaving = ref(false)

// Check user roles from store
const userRoles = computed(() => userStore.userData?.roles || [])
const isCPIC = computed(() => userRoles.value.includes('INPUT_USER'))
const isCM = computed(() => userRoles.value.includes('CONSTRUCTION_MANAGER'))

// Determine available actions
const canSaveDraft = computed(() => true)
const canShowNext = computed(() => currentStep.value < 5)
const canHandoff = computed(
  () =>
    isCPIC.value &&
    (projectStatus.value === 'DRAFT' || projectStatus.value === 'AWAITING_SUBMISSION')
)
const canSubmit = computed(
  () =>
    isCM.value &&
    (projectStatus.value === 'AWAITING_SUBMISSION' || projectStatus.value === 'REJECTED')
)

const handleBack = () => {
  controllerHandleBack()
}

const handleSaveDraft = async () => {
  isSaving.value = true
  try {
    await controllerSaveDraft()
    alert('一時保存しました')
  } catch (error) {
    console.error('Failed to save draft:', error)
    alert('保存に失敗しました')
  } finally {
    isSaving.value = false
  }
}

const handleHandoff = async () => {
  if (!confirm('工事責任者に引き継ぎますか？')) return

  isSaving.value = true
  try {
    await controllerHandoffToCM()
    alert('引き継ぎが完了しました')
    router.push({ name: ROUTE_NAMES.UI_010 })
  } catch (error) {
    console.error('Failed to handoff:', error)
    alert('引き継ぎに失敗しました')
  } finally {
    isSaving.value = false
  }
}

const handleSubmit = () => {
  if (isRejected.value) {
    // Show resubmission dialog for rejected projects
    showResubmissionDialog.value = true
  } else {
    // Normal submission - navigate to submit confirmation (UI-017)
    router.push({
      name: ROUTE_NAMES.UI_017,
      query: { projectCode: projectData.value.code }
    })
  }
}

const handleResubmit = async () => {
  if (!resubmissionExplanation.value.trim()) {
    alert('変更内容の説明を入力してください')
    return
  }

  if (resubmissionExplanation.value.length > 500) {
    alert('変更内容の説明は500文字以内で入力してください')
    return
  }

  isSaving.value = true
  try {
    await controllerResubmit(resubmissionExplanation.value)
    alert('再申請しました')
    showResubmissionDialog.value = false
    router.push({ name: ROUTE_NAMES.UI_010 })
  } catch (error) {
    console.error('Failed to resubmit:', error)
    alert('再申請に失敗しました')
  } finally {
    isSaving.value = false
  }
}

const getStatusLabel = (status: string) => {
  const labels: Record<string, string> = {
    DRAFT: '一時保存',
    AWAITING_SUBMISSION: '申請前',
    SUBMITTED: '申請中',
    APPROVED: '承認済',
    REJECTED: '却下',
    COMPLETED: '完了',
    DELETED: '削除済'
  }
  return labels[status] || status
}

onMounted(async () => {
  const projectCode = route.params.projectCode as string

  if (!projectCode) {
    console.error('Missing projectCode')
    router.push({ name: ROUTE_NAMES.UI_010 })
    return
  }

  // Initialize user data from localStorage
  userStore.initUserData()

  // Initialize edit mode and load project data
  await editController.initialize(projectCode)

  // Check if user has permission to edit this project
  if (projectStatus.value === 'SUBMITTED') {
    alert('申請中の工事は編集できません')
    router.push({ name: ROUTE_NAMES.UI_010 })
    return
  }

  if (projectStatus.value === 'APPROVED') {
    // APPROVED projects should use version creation flow (UI-020)
    console.log('Approved project - should use version creation')
    router.push({
      name: ROUTE_NAMES.UI_020,
      params: { projectCode }
    })
    return
  }

  isLoading.value = false

  console.log('EditProjectView - Project Code:', projectCode)
  console.log('EditProjectView - Project Status:', projectStatus.value)
  console.log('EditProjectView - User Roles:', userRoles.value)
  console.log('EditProjectView - Is CPIC:', isCPIC.value)
  console.log('EditProjectView - Is CM:', isCM.value)
  console.log('EditProjectView - Editable Steps:', getEditableSteps.value)
  console.log('EditProjectView - Is Rejected:', isRejected.value)

  // Stay in EditProjectView and display step workflow (v5.6)
  // No redirect - embed step content directly
})
</script>

<template>
  <div class="edit-project-container">
    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <!-- Main Content -->
    <div v-else>
      <!-- Header with Status -->
      <div class="d-flex justify-space-between align-center mb-6">
        <div>
          <h1 class="text-h4 font-weight-bold">
            工事編集{{ isRejected ? '（再申請）' : '' }}: {{ projectData.code }}
            {{ projectData.name }}
          </h1>
          <p class="text-body-2 text-grey-darken-1 mt-1">
            ステータス: {{ getStatusLabel(projectStatus) }}
          </p>
        </div>
        <v-chip :color="isRejected ? 'error' : 'grey'" variant="flat">
          {{ getStatusLabel(projectStatus) }}
        </v-chip>
      </div>

      <!-- Rejection Banner (only for rejected projects) -->
      <v-alert
        v-if="isRejected && rejectionInfo"
        type="error"
        variant="tonal"
        density="comfortable"
        class="mb-6"
        icon="mdi-alert-circle"
      >
        <div class="text-h6 font-weight-bold mb-2">⚠️ 却下理由</div>
        <div class="text-body-1 mb-2">{{ rejectionInfo.reason }}</div>
        <div class="text-caption">
          却下者: {{ rejectionInfo.rejectedBy }} | 却下日時: {{ rejectionInfo.rejectedAt }}
        </div>
      </v-alert>

      <!-- Step Indicator -->
      <StepIndicator
        :steps="stepIndicators"
        :current-step="currentStep"
        @step-click="handleStepClick"
      />

      <!-- Step Access Info -->
      <v-alert v-if="isCPIC" type="info" variant="tonal" density="compact" class="mb-6">
        <strong>CPIC編集モード:</strong> Step 1-2 のみ編集可能（Step 3-5 は閲覧のみ）
      </v-alert>
      <v-alert v-else-if="isCM" type="info" variant="tonal" density="compact" class="mb-6">
        <strong>CM編集モード:</strong> 全てのステップを編集可能
      </v-alert>

      <!-- Dynamic Step Content -->
      <div class="step-content-area mb-6">
        <!-- Step 1: Basic Info -->
        <div v-if="currentStep === 1">
          <ProjectBasicForm
            v-if="step1Controller.formData"
            :form-data="step1Controller.formData"
            :errors="step1Controller.errors"
            :customer-options="step1Controller.customerOptions"
            :location-options="step1Controller.locationOptions"
            :sales-group-options="step1Controller.salesGroupOptions"
            :sales-person-options="step1Controller.salesPersonOptions"
            :construction-manager-options="step1Controller.constructionManagerOptions"
            :emergency-contact-form-options="step1Controller.emergencyContactFormOptions"
            :worker-list-type-options="step1Controller.workerListTypeOptions"
            :work-instructions-type-options="step1Controller.workInstructionsTypeOptions"
            :company-specified-form-options="step1Controller.companySpecifiedFormOptions"
            :is-loading="step1Controller.isLoading"
            @update:field="step1Controller.updateField"
          />
        </div>

        <!-- Step 2: Calendar View -->
        <div v-if="currentStep === 2">
          <v-card elevation="2" class="pa-4">
            <h2 class="text-h5 font-weight-bold mb-4">作業工程</h2>
            <CalendarView
              v-if="step2Controller.scheduleData"
              :project-period-text="'工事期間'"
              :project-start-date="step2Controller.scheduleData.projectPeriod.startDate"
              :project-end-date="step2Controller.scheduleData.projectPeriod.endDate"
              :work-tasks="workTasks"
              :work-schedule-cells="workScheduleCells"
            />
          </v-card>
        </div>

        <!-- Step 3: RA Mode Selection -->
        <div v-if="currentStep === 3">
          <v-card elevation="2" class="pa-4 mb-4">
            <h2 class="text-h5 font-weight-bold mb-4">工事概要</h2>
            <ProjectSummary
              v-if="step3Controller.projectSummary"
              :summary="step3Controller.projectSummary"
            />
          </v-card>

          <v-card elevation="2" class="pa-4 mb-4">
            <h2 class="text-h5 font-weight-bold mb-4">RA方式選択</h2>
            <RAModeSelector
              v-if="step3Controller.raModeData"
              :selected-mode="step3Controller.raModeData.raMode"
              :options="step3Controller.raModeOptions"
              :readonly="isCPIC"
              @select="step3Controller.selectRAMode"
            />
          </v-card>

          <SimpleRAFileUpload
            v-if="step3Controller.raModeData?.raMode === 'CUSTOMER_FILE'"
            :uploaded-file="step3Controller.raModeData.uploadedFile || null"
            :readonly="isCPIC"
            @file-select="step3Controller.handleFileSelect"
            @file-remove="step3Controller.handleFileRemove"
          />
        </div>

        <!-- Step 4: Preconditions -->
        <div v-if="currentStep === 4">
          <v-card elevation="2" class="pa-4 mb-4">
            <h2 class="text-h5 font-weight-bold mb-4">
              【前提条件表】{{ step4Controller.preconditionData?.header?.projectName || '' }}
            </h2>
            <ProjectHeader
              v-if="step4Controller.preconditionData?.header"
              :header="step4Controller.preconditionData.header"
            />
          </v-card>
          <PreconditionForm
            v-if="step4Controller.preconditionData?.rows"
            :rows="step4Controller.preconditionData.rows"
            :is-loading="step4Controller.isLoading"
            :active-section-for-add-row="step4Controller.activeSectionForAddRow"
            @update-row="(id: string, notes: string) => step4Controller.updateRow(id, notes)"
          />
        </div>

        <!-- Step 5: Hazard Analysis -->
        <div v-if="currentStep === 5">
          <div
            v-if="step5Controller.hazardData?.workProcesses?.length === 0"
            class="text-center pa-12"
          >
            <v-icon size="80" color="grey">mdi-table-off</v-icon>
            <p class="text-h6 mt-4">作業工程がありません</p>
            <p class="text-body-2 text-grey mb-4">
              「作業工程追加」ボタンから作業工程を追加してください
            </p>
          </div>
          <div v-else class="work-processes-wrapper mb-4">
            <WorkProcessBlock
              v-for="(process, index) in step5Controller.hazardData?.workProcesses || []"
              :key="process.id"
              :work-process="process"
              :process-index="index"
              :readonly="isCPIC"
              @update-process-name="(name) => step5Controller.updateWorkProcess(process.id, name)"
              @clear-process="step5Controller.clearWorkProcess(process.id)"
              @delete-process="step5Controller.deleteWorkProcess(process.id)"
              @open-hazard-selection="
                (rowId) => step5Controller.openHazardSelection(process.id, rowId)
              "
              @open-mitigation-selection="
                (rowId) => step5Controller.openMitigationSelection(process.id, rowId)
              "
              @update-hazard-row="
                (rowId, field, value) =>
                  step5Controller.updateHazardRow(process.id, rowId, field, value)
              "
            />
          </div>
        </div>
      </div>

      <!-- Footer Action Buttons -->
      <v-card elevation="2" class="pa-4">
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

          <!-- Right: Action Buttons -->
          <div class="d-flex gap-3">
            <!-- Save Draft -->
            <v-btn
              v-if="canSaveDraft"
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
              v-if="canShowNext"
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

            <!-- Handoff to CM (CPIC only) -->
            <v-btn
              v-if="canHandoff"
              color="black"
              variant="elevated"
              size="large"
              :disabled="isSaving"
              @click="handleHandoff"
              class="text-none"
            >
              工事責任者へ引継ぐ
            </v-btn>

            <!-- Submit (CM only) -->
            <v-btn
              v-if="canSubmit"
              color="black"
              variant="elevated"
              size="large"
              :disabled="isSaving"
              @click="handleSubmit"
              class="text-none"
            >
              申請
            </v-btn>
          </div>
        </div>
      </v-card>
    </div>

    <!-- Resubmission Confirmation Dialog -->
    <v-dialog v-model="showResubmissionDialog" max-width="600px" persistent>
      <v-card>
        <v-card-title class="bg-error text-white pa-4">
          <span class="text-h6">再申請の確認</span>
        </v-card-title>

        <v-divider></v-divider>

        <v-card-text class="pa-6">
          <!-- Show rejection reason -->
          <div class="mb-4">
            <div class="text-body-2 font-weight-bold mb-2">却下理由:</div>
            <div class="text-body-2 pa-3 bg-grey-lighten-4 rounded">
              {{ rejectionInfo?.reason }}
            </div>
          </div>

          <!-- Explanation input (required) -->
          <div>
            <div class="text-body-2 font-weight-bold mb-2">
              変更内容の説明 <span class="text-error">（必須）</span>:
            </div>
            <v-textarea
              v-model="resubmissionExplanation"
              variant="outlined"
              rows="4"
              placeholder="却下理由に対してどのような修正を行ったか説明してください"
              counter="500"
              :rules="[
                (v: string) => !!v || '変更内容の説明は必須です',
                (v: string) => v.length <= 500 || '500文字以内で入力してください'
              ]"
            ></v-textarea>
          </div>
        </v-card-text>

        <v-divider></v-divider>

        <v-card-actions class="pa-4">
          <v-btn
            color="grey"
            variant="outlined"
            @click="showResubmissionDialog = false"
            class="text-none"
          >
            キャンセル
          </v-btn>
          <v-spacer></v-spacer>
          <v-btn
            color="black"
            variant="elevated"
            :disabled="!resubmissionExplanation.trim() || resubmissionExplanation.length > 500"
            @click="handleResubmit"
            class="text-none"
          >
            再申請
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/edit-project.scss';
</style>
