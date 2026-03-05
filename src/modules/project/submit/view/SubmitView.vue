<script setup lang="ts">
/**
 * SC-03-07: Submit Confirmation (formerly UI-017)
 * Full page view with expandable step sections
 */
import { ref, onMounted, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { useSubmitController } from '../controller/controller'
import StepIndicator from '../../step1/view/components/StepIndicator.vue'
import ProjectSignboardExportDialog from '../../detail/view/components/ProjectSignboardExportDialog.vue'
import type { ProjectDetail } from '../../detail/entities/entities'
import {
  formatCurrency,
  getRaMeetingStatusLabel,
  getRaMeetingStatusColor
} from '../consts/submit.constants'

// Expandable sections state
const expandedSections = ref({
  step1: true, // Default: expanded
  step2: false, // Default: collapsed
  step3: false, // Default: collapsed
  step4: false // Default: collapsed (FULL_RA only)
})

const route = useRoute()
const submitController = useSubmitController()

const {
  submitData,
  isLoading,
  isSubmitting,
  showConfirmModal,
  showSignboardExportDialog,
  commentLength,
  commentRemaining,
  backDestinationText,
  stepIndicators
} = storeToRefs(submitController)

const {
  initialize,
  updateComment,
  hideSubmitConfirmation,
  hideSignboardExportDialog,
  handleCancel,
  handleSubmit,
  handleExportSignboard,
  handleExportRASubmission,
  handleExportRADisplay,
  handleStepClick
} = submitController

// Map ProjectSummary to ProjectDetail format for dialog
const projectDetail = computed<ProjectDetail | null>(() => {
  if (!submitData.value.projectSummary) return null

  const summary = submitData.value.projectSummary
  return {
    projectCode: summary.projectCode,
    projectName: summary.projectName,
    customer: summary.customer || summary.clientName || '',
    location: summary.location || summary.address || '',
    startDate: summary.startDate || '',
    endDate: summary.endDate || '',
    contractAmount: summary.contractAmount,
    salesPerson: summary.salesPerson || summary.constructionPersonInCharge || '',
    constructionManager: summary.constructionManager,
    status: 'SUBMITTED' as const,
    version: 1,
    raMode: summary.raMode,
    raMeetingStatus: submitData.value.raMeetingStatus,
    totalPersonnelDays: summary.totalPersonnelDays,
    scheduleDaysCount: summary.scheduleDaysCount,
    preconditionCount: summary.preconditionCount,
    workProcessCount: summary.workProcessCount,
    hazardCount: summary.hazardCount,
    uploadedFileName: summary.uploadedFileName,
    uploadedFileSize: summary.uploadedFileSize,
    createdAt: new Date(),
    createdBy: summary.creator || '',
    updatedAt: new Date(),
    updatedBy: summary.creator || ''
  }
})

onMounted(() => {
  const projectCode = route.query.projectCode as string
  if (projectCode) {
    void initialize(projectCode)
  } else {
    console.error('Missing projectCode in query params')
  }
})

// Helper function to get file icon based on extension
const getFileIcon = (filename: string): string => {
  const extension = filename.split('.').pop()?.toLowerCase()

  switch (extension) {
    case 'xlsx':
    case 'xls':
      return 'mdi-file-excel'
    case 'docx':
    case 'doc':
      return 'mdi-file-word'
    case 'pptx':
    case 'ppt':
      return 'mdi-file-powerpoint'
    case 'pdf':
      return 'mdi-file-pdf-box'
    default:
      return 'mdi-file-document'
  }
}

// Helper function to format file size
const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}
</script>

<template>
  <div class="submit-container">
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
        <h1 class="text-h4 font-weight-bold">申請確認</h1>
        <p class="text-body-2 text-grey-darken-1 mt-1">工事コード: {{ submitData.projectCode }}</p>
      </div>
      <div v-if="submitData.applicationNumber" class="text-body-1 font-weight-medium">
        申請番号: {{ submitData.applicationNumber }}
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <!-- Main Content -->
    <div v-else>
      <!-- Section 1: Step 1 - 基本情報 (Expandable, default: expanded) -->
      <v-card elevation="2" class="mb-4">
        <v-card-title
          class="bg-primary text-white cursor-pointer"
          @click="expandedSections.step1 = !expandedSections.step1"
        >
          <v-icon start>{{
            expandedSections.step1 ? 'mdi-chevron-down' : 'mdi-chevron-right'
          }}</v-icon>
          Step 1: 基本情報
        </v-card-title>
        <v-expand-transition>
          <v-card-text v-show="expandedSections.step1" class="pa-4">
            <!-- Section 1.1: 基本工事情報 -->
            <div class="mb-4">
              <h4 class="text-subtitle-1 font-weight-bold mb-3">基本工事情報</h4>
              <v-table density="compact" class="summary-table">
                <tbody>
                  <tr>
                    <td class="font-weight-bold">会社名</td>
                    <td>{{ submitData.projectSummary.companyName || '-' }}</td>
                    <td class="font-weight-bold">起票者</td>
                    <td>{{ submitData.projectSummary.creator || '-' }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">セールス</td>
                    <td>{{ submitData.projectSummary.salesGroup || '-' }}</td>
                    <td class="font-weight-bold">工事担当者</td>
                    <td>{{ submitData.projectSummary.constructionPersonInCharge || '-' }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">工事担当者TEL</td>
                    <td>{{ submitData.projectSummary.cpicPhone || '-' }}</td>
                    <td class="font-weight-bold">工事責任者</td>
                    <td>{{ submitData.projectSummary.constructionManager || '-' }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">工事責任者TEL</td>
                    <td>{{ submitData.projectSummary.cmPhone || '-' }}</td>
                    <td class="font-weight-bold">客先注文番号</td>
                    <td>{{ submitData.projectSummary.customerOrderNo || '-' }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">工事コード</td>
                    <td>{{ submitData.projectSummary.projectCode }}</td>
                    <td class="font-weight-bold">工事名称</td>
                    <td>{{ submitData.projectSummary.projectName }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">工事期間（開始）</td>
                    <td>{{ submitData.projectSummary.startDate || '-' }}</td>
                    <td class="font-weight-bold">工事期間（終了）</td>
                    <td>{{ submitData.projectSummary.endDate || '-' }}</td>
                  </tr>
                </tbody>
              </v-table>
            </div>

            <!-- Section 1.3: 客先・作業場所情報 -->
            <div class="mb-4 pt-4 border-t">
              <h4 class="text-subtitle-1 font-weight-bold mb-3">客先・作業場所情報</h4>

              <!-- 客先情報 -->
              <div class="mb-3">
                <h5 class="text-body-1 font-weight-medium mb-2">客先情報</h5>
                <v-table density="compact" class="summary-table">
                  <tbody>
                    <tr>
                      <td class="font-weight-bold">会社名</td>
                      <td>
                        {{
                          submitData.projectSummary.clientName ||
                          submitData.projectSummary.customer ||
                          '-'
                        }}
                      </td>
                      <td class="font-weight-bold">会社コード</td>
                      <td>{{ submitData.projectSummary.clientCode || '-' }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">作業管理部署名</td>
                      <td>{{ submitData.projectSummary.clientDepartment || '-' }}</td>
                      <td class="font-weight-bold">担当者名</td>
                      <td>{{ submitData.projectSummary.contactName || '-' }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">TEL</td>
                      <td>{{ submitData.projectSummary.contactPhone || '-' }}</td>
                      <td></td>
                      <td></td>
                    </tr>
                  </tbody>
                </v-table>
              </div>

              <!-- 作業場所 -->
              <div>
                <h5 class="text-body-1 font-weight-medium mb-2">作業場所</h5>
                <v-table density="compact" class="summary-table">
                  <tbody>
                    <tr>
                      <td class="font-weight-bold">工場名</td>
                      <td>{{ submitData.projectSummary.factoryName || '-' }}</td>
                      <td class="font-weight-bold">住所</td>
                      <td>
                        {{
                          submitData.projectSummary.address ||
                          submitData.projectSummary.location ||
                          '-'
                        }}
                      </td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">建屋名</td>
                      <td>{{ submitData.projectSummary.buildingName || '-' }}</td>
                      <td class="font-weight-bold">作業場所(柱位置)</td>
                      <td>{{ submitData.projectSummary.workLocationPillar || '-' }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">現場管理部署名</td>
                      <td>{{ submitData.projectSummary.siteManagementDept || '-' }}</td>
                      <td class="font-weight-bold">担当者名</td>
                      <td>{{ submitData.projectSummary.siteManagerName || '-' }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">TEL</td>
                      <td>{{ submitData.projectSummary.siteManagerPhone || '-' }}</td>
                      <td></td>
                      <td></td>
                    </tr>
                  </tbody>
                </v-table>
              </div>
            </div>

            <!-- Section 1.3: 請負区分 -->
            <div class="mb-4 pt-4 border-t">
              <h4 class="text-subtitle-1 font-weight-bold mb-3">請負区分</h4>
              <v-table density="compact" class="summary-table">
                <tbody>
                  <tr>
                    <td class="font-weight-bold">請負区分</td>
                    <td>
                      {{
                        submitData.projectSummary.contractType === 'prime'
                          ? '元請'
                          : submitData.projectSummary.contractType === 'sub'
                            ? '下請'
                            : '-'
                      }}
                    </td>
                    <template v-if="submitData.projectSummary.contractType === 'sub'">
                      <td class="font-weight-bold">注文会社</td>
                      <td>{{ submitData.projectSummary.orderingCompany || '-' }}</td>
                    </template>
                    <template v-else>
                      <td></td>
                      <td></td>
                    </template>
                  </tr>
                </tbody>
              </v-table>
            </div>

            <!-- Section 1.5: 工事請負金額 -->
            <div class="mb-4 pt-4 border-t">
              <h4 class="text-subtitle-1 font-weight-bold mb-3">工事請負金額</h4>
              <v-table density="compact" class="summary-table">
                <tbody>
                  <tr>
                    <td class="font-weight-bold">工事請負金額</td>
                    <td>{{ formatCurrency(submitData.projectSummary.contractAmount) }}</td>
                    <td></td>
                    <td></td>
                  </tr>
                </tbody>
              </v-table>
            </div>

            <!-- Section 1.6: 施工会社 -->
            <div class="mb-4 pt-4 border-t">
              <h4 class="text-subtitle-1 font-weight-bold mb-3">施工会社</h4>
              <v-table density="compact" class="summary-table">
                <tbody>
                  <tr>
                    <td class="font-weight-bold">当社件名親伝番</td>
                    <td>{{ submitData.projectSummary.internalReferenceNo || '-' }}</td>
                    <td class="font-weight-bold">会社名（コード）</td>
                    <td>{{ submitData.projectSummary.constructionCompanyCode || '-' }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">会社名</td>
                    <td>
                      {{
                        submitData.projectSummary.constructionCompanyName ||
                        submitData.projectSummary.vendorName ||
                        '-'
                      }}
                    </td>
                    <td class="font-weight-bold">担当者</td>
                    <td>{{ submitData.projectSummary.constructionContactPerson || '-' }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">TEL</td>
                    <td>{{ submitData.projectSummary.constructionContactPhone || '-' }}</td>
                    <td class="font-weight-bold">作業責任者(安全衛生責任者)</td>
                    <td>
                      {{
                        submitData.projectSummary.workSupervisor ||
                        submitData.projectSummary.constructor ||
                        '-'
                      }}
                    </td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">携帯電話番号</td>
                    <td>{{ submitData.projectSummary.supervisorMobilePhone || '-' }}</td>
                    <td></td>
                    <td></td>
                  </tr>
                </tbody>
              </v-table>
            </div>

            <!-- Section 1.6: 労災保険 -->
            <div class="mb-4 pt-4 border-t">
              <h4 class="text-subtitle-1 font-weight-bold mb-3">労災保険</h4>
              <v-table density="compact" class="summary-table">
                <tbody>
                  <tr>
                    <td class="font-weight-bold">労災保険No.</td>
                    <td>{{ submitData.projectSummary.laborInsuranceNo || '-' }}</td>
                    <td class="font-weight-bold">労災作業内容</td>
                    <td>{{ submitData.projectSummary.workContentType || '-' }}</td>
                  </tr>
                </tbody>
              </v-table>
            </div>

            <!-- Section 1.7: 帳票設定 (Form Settings) -->
            <div class="mb-4 pt-4 border-t">
              <h4 class="text-subtitle-1 font-weight-bold mb-3">【帳票設定】</h4>
              <v-table density="compact" class="summary-table">
                <tbody>
                  <tr>
                    <td class="font-weight-bold">緊急連絡表設定</td>
                    <td>{{ submitData.projectSummary.emergencyContactForm || '-' }}</td>
                    <td class="font-weight-bold">作業者名簿・資格一覧表</td>
                    <td>{{ submitData.projectSummary.workerListType || '-' }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">作業指示書・KYM実施記録</td>
                    <td>{{ submitData.projectSummary.workInstructionsType || '-' }}</td>
                    <td class="font-weight-bold">各社指定帳票</td>
                    <td>{{ submitData.projectSummary.companySpecifiedForm || '-' }}</td>
                  </tr>
                </tbody>
              </v-table>
            </div>

            <!-- Section 1.8: リスク管理フラグ (Risk Management Flags) -->
            <div class="mb-4 pt-4 border-t">
              <h4 class="text-subtitle-1 font-weight-bold mb-3">リスク管理フラグ</h4>
              <v-table density="compact" class="summary-table">
                <tbody>
                  <tr>
                    <td class="font-weight-bold">挟まれ・巻込まれ</td>
                    <td>
                      {{
                        submitData.projectSummary.riskPinchEntanglement === 'yes'
                          ? '有'
                          : submitData.projectSummary.riskPinchEntanglement === 'no'
                            ? '無'
                            : '-'
                      }}
                    </td>
                    <td class="font-weight-bold">車輌</td>
                    <td>
                      {{
                        submitData.projectSummary.riskVehicle === 'yes'
                          ? '有'
                          : submitData.projectSummary.riskVehicle === 'no'
                            ? '無'
                            : '-'
                      }}
                    </td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">感電</td>
                    <td>
                      {{
                        submitData.projectSummary.riskElectricShock === 'yes'
                          ? '有'
                          : submitData.projectSummary.riskElectricShock === 'no'
                            ? '無'
                            : '-'
                      }}
                    </td>
                    <td class="font-weight-bold">重量物</td>
                    <td>
                      {{
                        submitData.projectSummary.riskHeavyObjects === 'yes'
                          ? '有'
                          : submitData.projectSummary.riskHeavyObjects === 'no'
                            ? '無'
                            : '-'
                      }}
                    </td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">墜落・転落</td>
                    <td>
                      {{
                        submitData.projectSummary.riskFall === 'yes'
                          ? '有'
                          : submitData.projectSummary.riskFall === 'no'
                            ? '無'
                            : '-'
                      }}
                    </td>
                    <td class="font-weight-bold">火気作業</td>
                    <td>
                      {{
                        submitData.projectSummary.riskHotWork === 'yes'
                          ? '有'
                          : submitData.projectSummary.riskHotWork === 'no'
                            ? '無'
                            : '-'
                      }}
                    </td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">環境</td>
                    <td>
                      {{
                        submitData.projectSummary.riskEnvironment === 'yes'
                          ? '有'
                          : submitData.projectSummary.riskEnvironment === 'no'
                            ? '無'
                            : '-'
                      }}
                    </td>
                    <td></td>
                    <td></td>
                  </tr>
                </tbody>
              </v-table>
            </div>
          </v-card-text>
        </v-expand-transition>
      </v-card>

      <!-- Section 2: Step 2 - 作業日程 (Expandable, default: collapsed) -->
      <v-card elevation="2" class="mb-4">
        <v-card-title
          class="bg-info text-white cursor-pointer"
          @click="expandedSections.step2 = !expandedSections.step2"
        >
          <v-icon start>{{
            expandedSections.step2 ? 'mdi-chevron-down' : 'mdi-chevron-right'
          }}</v-icon>
          Step 2: 作業日程
        </v-card-title>
        <v-expand-transition>
          <v-card-text v-show="expandedSections.step2" class="pa-4">
            <div class="text-body-1">
              <p>作業日数: {{ submitData.projectSummary.scheduleDaysCount }}日</p>
              <p>総作業者数: {{ submitData.projectSummary.totalPersonnelDays }}人日</p>
            </div>
          </v-card-text>
        </v-expand-transition>
      </v-card>

      <!-- Section 3: Step 3 - RA方式 (Expandable, default: collapsed) -->
      <v-card elevation="2" class="mb-4">
        <v-card-title
          class="bg-secondary text-white cursor-pointer"
          @click="expandedSections.step3 = !expandedSections.step3"
        >
          <v-icon start>{{
            expandedSections.step3 ? 'mdi-chevron-down' : 'mdi-chevron-right'
          }}</v-icon>
          Step 3: RA方式
        </v-card-title>
        <v-expand-transition>
          <v-card-text v-show="expandedSections.step3" class="pa-4">
            <div class="text-body-1 mb-3">
              <p class="font-weight-bold">
                選択方式:
                {{ submitData.projectSummary.raMode === 'FULL_RA' ? '自社実施' : '簡易RA' }}
              </p>
            </div>
            <!-- Uploaded file info (if CUSTOMER_FILE) -->
            <div
              v-if="
                submitData.projectSummary.raMode === 'CUSTOMER_FILE' &&
                submitData.projectSummary.uploadedFileName
              "
              class="mt-4"
            >
              <div class="d-flex align-center">
                <v-icon size="40" color="primary" class="mr-4">
                  {{ getFileIcon(submitData.projectSummary.uploadedFileName) }}
                </v-icon>
                <div>
                  <div class="text-subtitle-1 font-weight-bold">
                    {{ submitData.projectSummary.uploadedFileName }}
                  </div>
                  <div class="text-caption text-grey">
                    {{ formatFileSize(submitData.projectSummary.uploadedFileSize || 0) }}
                  </div>
                </div>
              </div>
            </div>
          </v-card-text>
        </v-expand-transition>
      </v-card>

      <!-- Section 4: Step 4 - 前提条件 (Expandable, default: collapsed, FULL_RA only) -->
      <v-card v-if="submitData.projectSummary.raMode === 'FULL_RA'" elevation="2" class="mb-4">
        <v-card-title
          class="bg-warning text-white cursor-pointer"
          @click="expandedSections.step4 = !expandedSections.step4"
        >
          <v-icon start>{{
            expandedSections.step4 ? 'mdi-chevron-down' : 'mdi-chevron-right'
          }}</v-icon>
          Step 4: 前提条件
        </v-card-title>
        <v-expand-transition>
          <v-card-text v-show="expandedSections.step4" class="pa-4">
            <div class="text-body-1">
              <p>前提条件数: {{ submitData.projectSummary.preconditionCount || 0 }}件</p>
            </div>
          </v-card-text>
        </v-expand-transition>
      </v-card>

      <!-- RA Meeting Status -->
      <v-card elevation="2" class="mb-4">
        <v-card-title class="bg-info text-white">
          <v-icon start>mdi-account-group</v-icon>
          【RAミーティング】
        </v-card-title>
        <v-card-text class="pa-4">
          <div class="d-flex align-center">
            <span class="text-body-1 font-weight-bold mr-3">ステータス:</span>
            <v-chip
              :color="getRaMeetingStatusColor(submitData.raMeetingStatus)"
              variant="flat"
              size="large"
            >
              {{ getRaMeetingStatusLabel(submitData.raMeetingStatus) }}
            </v-chip>
          </div>
        </v-card-text>
      </v-card>

      <!-- Approval Route -->
      <v-card elevation="2" class="mb-4">
        <v-card-title class="bg-success text-white">
          <v-icon start>mdi-route</v-icon>
          【承認ルート】
        </v-card-title>
        <v-card-text class="pa-4">
          <div class="d-flex justify-space-around align-center approval-route mb-4">
            <v-card
              v-for="(step, index) in submitData.approvalRoute"
              :key="step.level"
              flat
              outlined
              class="approval-step"
            >
              <v-card-text class="text-center pa-4">
                <h4 class="text-subtitle-1 font-weight-bold mb-2">{{ step.position }}</h4>
                <p class="text-body-2">{{ step.approverName }}</p>
              </v-card-text>
              <v-icon
                v-if="index < submitData.approvalRoute.length - 1"
                class="approval-arrow"
                color="grey"
                >mdi-arrow-right</v-icon
              >
            </v-card>
          </div>
          <v-alert type="info" variant="tonal" density="compact">
            <v-icon start>mdi-information</v-icon>
            ※ いずれか1名の承認で完了
          </v-alert>
        </v-card-text>
      </v-card>

      <!-- Manager Comment -->
      <v-card elevation="2" class="mb-4">
        <v-card-title>
          <v-icon start>mdi-comment-text</v-icon>
          【工事責任者コメント】 (任意)
        </v-card-title>
        <v-card-text class="pa-4">
          <v-textarea
            :model-value="submitData.managerComment"
            variant="outlined"
            rows="4"
            placeholder="コメントを入力してください（任意）"
            :counter="500"
            :maxlength="500"
            @update:model-value="updateComment"
          ></v-textarea>
          <p class="text-caption text-grey">
            {{ commentLength }}/500文字 (残り: {{ commentRemaining }})
          </p>
        </v-card-text>
      </v-card>

      <!-- Export Buttons -->
      <v-card elevation="2" class="mb-4">
        <v-card-text class="pa-4">
          <div class="d-flex gap-2 flex-wrap">
            <v-btn
              color="grey-darken-1"
              variant="outlined"
              size="large"
              class="text-none"
              @click="handleExportSignboard"
            >
              <v-icon start>mdi-file-excel</v-icon>
              工事看板Excel出力
            </v-btn>
            <v-btn
              color="grey-darken-1"
              variant="outlined"
              size="large"
              class="text-none"
              @click="handleExportRASubmission"
            >
              <v-icon start>mdi-file-document-outline</v-icon>
              RA記録（提出用）
            </v-btn>
            <v-btn
              color="grey-darken-1"
              variant="outlined"
              size="large"
              class="text-none"
              @click="handleExportRADisplay"
            >
              <v-icon start>mdi-file-document</v-icon>
              RA記録（表示用）
            </v-btn>
          </div>
        </v-card-text>
      </v-card>

      <!-- Action Buttons -->
      <v-card elevation="2" class="pa-4">
        <div class="d-flex justify-space-between align-center mb-2">
          <v-btn
            color="default"
            variant="outlined"
            size="large"
            @click="handleCancel"
            class="text-none"
          >
            <v-icon start>mdi-arrow-left</v-icon>
            戻る
          </v-btn>

          <v-btn
            color="black"
            variant="elevated"
            size="large"
            :disabled="isSubmitting"
            @click="showConfirmModal = true"
            class="text-none"
          >
            <v-icon start>mdi-send</v-icon>
            申請する
          </v-btn>
        </div>

        <!-- Back destination hint -->
        <p class="text-body-2 text-grey mt-2">{{ backDestinationText }}</p>
      </v-card>
    </div>

    <!-- Confirm Modal (P-08-02: Modal Dialog) -->
    <v-dialog v-model="showConfirmModal" max-width="500px" persistent>
      <v-card>
        <v-card-title class="d-flex justify-space-between align-center pa-4 bg-grey-lighten-4">
          <span class="text-subtitle-1 font-weight-bold">確認</span>
          <v-btn
            icon="mdi-close"
            variant="text"
            size="small"
            :disabled="isSubmitting"
            @click="hideSubmitConfirmation"
          ></v-btn>
        </v-card-title>
        <v-card-text class="pa-6">
          <p class="text-body-1 mb-4">この内容で申請してもよろしいですか？</p>
          <div class="text-body-2">
            <div>工事コード: {{ submitData.projectSummary.projectCode }}</div>
            <div>工事名称: {{ submitData.projectSummary.projectName }}</div>
          </div>
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-btn
            color="default"
            variant="outlined"
            @click="hideSubmitConfirmation"
            :disabled="isSubmitting"
            class="text-none"
          >
            キャンセル
          </v-btn>
          <v-spacer></v-spacer>
          <v-btn
            color="black"
            variant="elevated"
            :loading="isSubmitting"
            @click="handleSubmit"
            class="text-none"
          >
            <v-icon start>mdi-check</v-icon>
            申請する
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Signboard Export Dialog -->
    <ProjectSignboardExportDialog v-model="showSignboardExportDialog" :project="projectDetail" />
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/submit-view.scss';
</style>
