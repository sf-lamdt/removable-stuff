<script setup lang="ts">
/**
 * SC-03-08: Project Detail View (formerly UI-018)
 * Main view component - Updated with Sticky Step Bar (v5.5)
 */
import { onMounted, ref, watch, nextTick, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { useProjectDetailController } from '../controller/controller'
import {
  getStatusLabel,
  getStatusColor,
  formatCurrency,
  formatFileSize
} from '../consts/detail.constants'
import {
  getRaMeetingStatusLabel,
  getRaMeetingStatusColor
} from '../../submit/consts/submit.constants'
import { ROUTE_NAMES } from '@/common/const/routes'
import { isApprover, isAdmin, isGA } from '@/common/utils/rolePermissions'
import DeleteRequestDialog from './components/DeleteRequestDialog.vue'
import ConfirmationDialog from '@/common/components/ConfirmationDialog.vue'
import VersionHistoryModal from './components/VersionHistoryModal.vue'
import InsuranceEditModal from '@/modules/affairs/laborinsurance/view/components/InsuranceEditModal.vue'
import ProjectSignboardExportDialog from './components/ProjectSignboardExportDialog.vue'
import type { LaborInsuranceRow } from '@/modules/affairs/laborinsurance/export/entities/export.entities'

const route = useRoute()
const detailController = useProjectDetailController()

const { projectDetail, approvalHistory, attachments, isLoading } = storeToRefs(detailController)

// Modal states for FULL_RA cards
const showPreconditionModal = ref(false)
const showWorkProcessModal = ref(false)
const showHazardModal = ref(false)
const showMitigationModal = ref(false)
const showAttachmentsModal = ref(false)
const showDeleteRequestModal = ref(false)
const showDeleteConfirmModal = ref(false)
const showCompleteConfirmModal = ref(false)
const showSuccessModal = ref(false)
const successMessage = ref('')

// Completion registration form state
const completionDate = ref('')
const completionNote = ref('')
const completionDateError = ref('')
const isSubmittingCompletion = ref(false)

// Today's date for date picker max constraint
const today = computed(() => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
})

// Version selector state
const availableVersions = ref<number[]>([])
const selectedVersion = ref<number>(1)

// Route override modal state (Admin only, SUBMITTED status)
const showRouteOverrideModal = ref(false)
const routeOverrideReason = ref('')
const routeOverrideTarget = ref('')
const routeOverrideNewApprover = ref('')
const routeOverrideError = ref('')
const isSubmittingRouteOverride = ref(false)

// Version history modal state
const showVersionHistoryModal = ref(false)

// Insurance edit modal state (GA only)
const showInsuranceEditModal = ref(false)
const mockInsuranceData = ref<LaborInsuranceRow | null>(null)

// Signboard export modal state
const showSignboardExportModal = ref(false)

// Expandable sections state (v6.3 - Full page scroll layout)
const expandedSections = ref({
  step1: true, // Default: expanded
  step2: true, // v6.4: expanded by default
  step3: true, // v6.4: expanded by default
  step4: true, // v6.4: expanded by default (FULL_RA only)
  step5: true // v6.4: expanded by default (FULL_RA only)
})

const router = useRouter()
const { initialize, handleEdit, handleSubmit, handleViewApprovalHistory } = detailController

// Computed: Approval route from approval history
const approvalRoute = computed(() => {
  // In real app, this would come from API
  // For now, create from approval history or mock data
  if (approvalHistory.value.length > 0) {
    return approvalHistory.value.map((item, index) => ({
      level: item.level || index + 1,
      position: item.position || '承認者',
      approverName: item.approverName,
      status: item.status
    }))
  }
  // Mock approval route if no history (v6.6: 承認者 / 代理承認者 / 代理承認者)
  return [
    { level: 1, position: '承認者', approverName: '佐藤次郎', status: 'APPROVED' },
    { level: 2, position: '代理承認者', approverName: '鈴木太郎', status: 'PENDING' },
    { level: 3, position: '代理承認者', approverName: '田中一郎', status: 'PENDING' }
  ]
})

// Computed: RA Meeting Status
const raMeetingStatus = computed(() => {
  return projectDetail.value?.raMeetingStatus || 'NOT_CONDUCTED'
})

// RA前提条件詳細 (v6.5 - Same as UI-031)
const raPreconditionDetail = computed(() => {
  return {
    header: {
      管理番号: '5555',
      工事場所: projectDetail.value?.location ?? '-',
      安全管理者: '高橋',
      工事名称: projectDetail.value?.projectName ?? '-',
      工期: projectDetail.value
        ? `${projectDetail.value.startDate} ~ ${projectDetail.value.endDate}`
        : '-',
      作業責任者: projectDetail.value?.constructionManager ?? '-'
    },
    categories: [
      {
        title: '①作業内容',
        lines: [
          'a.準備作業: 作業区画 設備養生, 資材搬入',
          'b.本作業: アンカー打ち 架台・機械設置, 電気配線',
          'c.後始末作業: 高所作業車退場 作業区画撤去'
        ]
      },
      {
        title: '②取扱う物(材料)',
        lines: ['水性塗料18L 10缶', '生コンクリート20m³']
      },
      {
        title: '③使用する機材、器具類',
        lines: ['フォークリフト', '高所作業車8m']
      },
      {
        title: '④人的条件',
        lines: [
          'a.人数・属性: 作業責任者1名 作業者5名',
          'b.知識・技能: 玉掛け, 高所作業',
          'c.周辺作業者: 他社との混在作業'
        ]
      },
      {
        title: '⑤場所・スペース的制約条件',
        lines: ['通路内作業', '作業床の高さ6m']
      },
      {
        title: '⑥発注者からの提示',
        lines: ['工場休日限定', 'A遮断機は活線状態']
      }
    ]
  }
})

// RA危険源分析テーブル (v6.5 - Same as UI-031)
const hazardHeaders = [
  { title: '危険源', key: 'hazard' },
  { title: '危険・有害要因', key: 'factor' },
  { title: 'リスク評価', key: 'initial' },
  { title: '低減対策', key: 'mitigation' },
  { title: '再評価', key: 'recheck' }
]

const hazardGroups = computed(() => {
  return [
    {
      title: '作業工程1: 荷下ろし',
      items: [
        {
          hazard: '挟まれ',
          factor: 'トラック荷台で挟まれ',
          initial: 'B (12)',
          mitigation: '安全帯着用',
          recheck: 'D (4)'
        },
        {
          hazard: '墜落',
          factor: '荷台からの転落',
          initial: 'A (16)',
          mitigation: '昇降設備使用',
          recheck: 'C (8)'
        }
      ]
    },
    {
      title: '作業工程2: 配線作業',
      items: [
        {
          hazard: '感電',
          factor: '活線作業',
          initial: 'A (20)',
          mitigation: '停電確認, 検電器',
          recheck: 'C (6)'
        },
        {
          hazard: '重量物',
          factor: '制御盤の落下',
          initial: 'B (15)',
          mitigation: '2人作業, 台車',
          recheck: 'D (3)'
        }
      ]
    }
  ]
})

// Check if current user is an approver
const userIsApprover = computed(() => isApprover())

// Check if current user is admin
const userIsAdmin = computed(() => isAdmin())

// Check if current user is GA
const userIsGA = computed(() => isGA())

// Check if should highlight create button
const shouldHighlightCreate = computed(() => {
  const highlight = route.query.highlight
  return highlight === 'create'
})

// Computed for history counts
const approvalHistoryCount = computed(() => {
  return approvalHistory.value.length
})

// Handler for 工事看板出力 (Signboard Export) - v6.2: Open modal instead of navigating
const handleSignboardExport = () => {
  if (projectDetail.value) {
    showSignboardExportModal.value = true
  }
}

// Copy project -> Step1 (copy mode)
const handleCopyProject = () => {
  if (!projectDetail.value) return
  router.push({
    name: ROUTE_NAMES.UI_012,
    query: {
      mode: 'copy',
      projectCode: projectDetail.value.projectCode
    }
  })
}

// Handle approve/reject for DELETE_WAITING status
const handleApproveReject = () => {
  if (projectDetail.value) {
    router.push({
      name: ROUTE_NAMES.UI_031,
      params: { projectCode: projectDetail.value.projectCode },
      query: { from: route.query.from || 'list', action: 'deleteApproval' }
    })
  }
}

// Function to check and open delete request dialog
const checkAndOpenDeleteRequestDialog = () => {
  const action = route.query.action
  const actionValue = Array.isArray(action) ? action[0] : action

  if (
    actionValue === 'deleteRequest' &&
    projectDetail.value?.status === 'APPROVED' &&
    !showDeleteRequestModal.value
  ) {
    console.log('Auto-opening delete request dialog for:', projectDetail.value.projectCode)
    showDeleteRequestModal.value = true
    // Remove query param after opening dialog to clean URL
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { action, ...restQuery } = route.query
    router.replace({
      path: route.path,
      query: restQuery
    })
  }
}

// Initialize available versions
const initializeVersions = () => {
  if (projectDetail.value) {
    // Mock: Generate versions from 1 to current version
    availableVersions.value = Array.from(
      { length: projectDetail.value.version },
      (_, i) => i + 1
    ).reverse() // Latest first
    selectedVersion.value = projectDetail.value.version
  }
}

// Handle version change
const handleVersionChange = async (version: number) => {
  if (!projectDetail.value) return
  selectedVersion.value = version
  // Reload project detail with selected version
  await initialize(projectDetail.value.projectCode, version)
}

// Handle route override (Admin only)
const handleRouteOverride = () => {
  showRouteOverrideModal.value = true
  routeOverrideReason.value = ''
  routeOverrideTarget.value = ''
  routeOverrideNewApprover.value = ''
  routeOverrideError.value = ''
}

// Submit route override
const submitRouteOverride = async () => {
  routeOverrideError.value = ''

  if (!routeOverrideReason.value.trim()) {
    routeOverrideError.value = '変更理由は必須です'
    return
  }

  if (!routeOverrideTarget.value || !routeOverrideNewApprover.value) {
    routeOverrideError.value = '変更対象と新承認者を選択してください'
    return
  }

  isSubmittingRouteOverride.value = true

  try {
    // In real app, call API to override route
    console.log('Route override:', {
      reason: routeOverrideReason.value,
      target: routeOverrideTarget.value,
      newApprover: routeOverrideNewApprover.value
    })

    // Close modal and show success
    showRouteOverrideModal.value = false
    successMessage.value = '承認経路を変更しました。関係者に通知されました。'
    showSuccessModal.value = true

    // Reload project detail
    if (projectDetail.value) {
      await initialize(projectDetail.value.projectCode)
    }
  } catch (error) {
    console.error('Failed to override route:', error)
    routeOverrideError.value = '承認経路の変更に失敗しました'
  } finally {
    isSubmittingRouteOverride.value = false
  }
}

onMounted(() => {
  const projectCode = route.params.projectCode as string
  if (projectCode) {
    void initialize(projectCode).then(async () => {
      // Wait for reactive updates
      await nextTick()
      // Initialize versions
      initializeVersions()
      // Auto-open delete request if directed from list view
      checkAndOpenDeleteRequestDialog()
    })
  } else {
    console.error('Missing projectCode in route params')
  }
})

// Watch for projectDetail changes to update versions
watch(
  () => projectDetail.value?.version,
  () => {
    initializeVersions()
  }
)

// Watch for projectDetail.status changes (when data loads)
watch(
  () => [projectDetail.value?.status, route.query.action],
  async ([status, action]) => {
    if (status === 'APPROVED' && action === 'deleteRequest') {
      await nextTick()
      checkAndOpenDeleteRequestDialog()
    }
  },
  { immediate: false }
)

const handleRequestDeleteSubmit = (payload: { project: any; reason: string }) => {
  console.log('Delete request submitted in detail:', payload)
  // In real app, call controller.submitDeleteRequest(payload)

  // Transition behavior requested: Close modal -> Success -> UI-018
  showDeleteRequestModal.value = false
  successMessage.value = '削除申請を送信しました。工事安全推進課の承認をお待ちください。'
  showSuccessModal.value = true
}

const confirmDeleteAction = () => {
  console.log('Delete DRAFT project:', projectDetail.value?.projectCode)
  // In real app, call API to hard delete project
  // Then navigate back
  const from = route.query.from
  const fromValue = Array.isArray(from) ? from[0] : from
  if (fromValue === 'dashboard') {
    router.push({ name: ROUTE_NAMES.DASHBOARD })
  } else {
    router.push({ name: ROUTE_NAMES.UI_010 })
  }
}

// Initialize completion date to today when modal opens
const openCompleteModal = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  completionDate.value = `${year}-${month}-${day}`
  completionNote.value = ''
  completionDateError.value = ''
  showCompleteConfirmModal.value = true
}

// Validate completion form
const validateCompletionForm = (): boolean => {
  completionDateError.value = ''

  if (!completionDate.value) {
    completionDateError.value = '完了日は必須です'
    return false
  }

  const selectedDate = new Date(completionDate.value)
  const now = new Date()
  now.setHours(23, 59, 59, 999) // Set to end of today

  if (selectedDate > now) {
    completionDateError.value = '完了日は未来の日付にできません'
    return false
  }

  if (projectDetail.value?.status !== 'APPROVED') {
    completionDateError.value = '承認済みのプロジェクトのみ完了登録できます'
    return false
  }

  return true
}

const confirmCompleteAction = () => {
  if (!validateCompletionForm()) {
    return
  }

  isSubmittingCompletion.value = true

  try {
    console.log('Complete project:', projectDetail.value?.projectCode)
    console.log('Completion date:', completionDate.value)
    console.log('Completion note:', completionNote.value)

    // In real app, call API to complete project with date and note
    // await projectRepository.completeProject(projectDetail.value.projectCode, {
    //   completionDate: completionDate.value,
    //   note: completionNote.value
    // })

    // Close modal and show success
    showCompleteConfirmModal.value = false
    successMessage.value = 'プロジェクトを完了登録しました'
    showSuccessModal.value = true

    // Reload status
    if (projectDetail.value) {
      void initialize(projectDetail.value.projectCode)
    }
  } catch (error) {
    console.error('Failed to complete project:', error)
    alert('完了登録に失敗しました')
  } finally {
    isSubmittingCompletion.value = false
  }
}

const closeCompleteModal = () => {
  completionDate.value = ''
  completionNote.value = ''
  completionDateError.value = ''
  showCompleteConfirmModal.value = false
}

// Handle back button - navigate based on source
const handleBack = () => {
  const from = route.query.from
  const fromValue = Array.isArray(from) ? from[0] : from

  if (fromValue === 'dashboard') {
    // Navigate back to dashboard
    router.push({ name: ROUTE_NAMES.DASHBOARD })
  } else {
    // Default: navigate back to project list
    router.push({ name: ROUTE_NAMES.UI_010 })
  }
}

// Open version history modal
const openVersionHistoryModal = () => {
  showVersionHistoryModal.value = true
}

// Handle version selection from modal
const handleVersionSelect = async (version: number) => {
  if (!projectDetail.value) return
  selectedVersion.value = version
  // Reload project detail with selected version
  await initialize(projectDetail.value.projectCode, version)
}

// Handle version comparison
const handleVersionCompare = (fromVersion: number, toVersion: number) => {
  console.log('Compare versions:', fromVersion, 'vs', toVersion)
  // For now, just log
  console.log(`バージョン比較: v${fromVersion} と v${toVersion}`)
}

// Handle insurance edit (GA only)
const handleInsuranceEdit = () => {
  if (!mockInsuranceData.value && projectDetail.value) {
    // Initialize mock data from project detail
    mockInsuranceData.value = {
      code: projectDetail.value.projectCode,
      name: projectDetail.value.projectName,
      client: projectDetail.value.customer,
      location: projectDetail.value.location,
      department: 'OTHER',
      periodFrom: projectDetail.value.startDate,
      periodTo: projectDetail.value.endDate,
      status: 'NOT_APPLIED',
      category: '361',
      siteAddress: projectDetail.value.location,
      contractAmount: projectDetail.value.contractAmount,
      additionAmount: 0,
      deductionAmount: 0,
      laborCostRate: 0,
      updatedAt: null
    }
  }
  showInsuranceEditModal.value = true
}

const handleInsuranceSaved = (updatedRow: LaborInsuranceRow) => {
  console.log('Insurance data saved:', updatedRow)
  mockInsuranceData.value = updatedRow
  // In real app, call API to update insurance status
  if (projectDetail.value) {
    // Mock update: change insuranceStatus
    projectDetail.value.insuranceStatus = updatedRow.status
  }
  showSuccessModal.value = true
  successMessage.value = '労災保険情報を更新しました'
}

const getInsuranceStatusLabel = (status?: string) => {
  switch (status) {
    case 'APPLIED':
      return '申請済み'
    case 'SUBMITTED':
      return '提出済み'
    case 'EXCLUDED':
      return '対象外'
    default:
      return '未申請'
  }
}

const getInsuranceStatusColor = (status?: string) => {
  switch (status) {
    case 'APPLIED':
    case 'SUBMITTED':
      return 'success'
    case 'EXCLUDED':
      return 'grey'
    default:
      return 'warning'
  }
}
</script>

<template>
  <div class="detail-container">
    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <!-- Main Content -->
    <div v-else-if="projectDetail">
      <!-- Section 1: Header Bar (Version at VERY TOP) -->
      <v-card elevation="2" class="mb-4">
        <v-card-text class="pa-3">
          <div class="d-flex justify-space-between align-center flex-wrap gap-3">
            <!-- Left: Back Button -->
            <v-btn color="grey" variant="outlined" @click="handleBack" class="text-none">
              戻る
            </v-btn>

            <!-- Center: Version Selector -->
            <div class="d-flex align-center gap-2">
              <span class="text-body-2">バージョン:</span>
              <v-select
                v-if="availableVersions.length > 1"
                v-model="selectedVersion"
                :items="
                  availableVersions.map((v) => {
                    const isLatest = v === projectDetail!.version
                    const statusLabel = isLatest ? getStatusLabel(projectDetail!.status) : '承認済'
                    return {
                      title: `v${v}${isLatest ? ` (${statusLabel})` : ' (承認済)'}`,
                      value: v
                    }
                  })
                "
                variant="outlined"
                density="compact"
                hide-details
                style="width: 200px"
                @update:model-value="handleVersionChange"
              ></v-select>
              <span v-else class="text-body-2 font-weight-bold"
                >v{{ projectDetail.version }} ({{ getStatusLabel(projectDetail.status) }})</span
              >
            </div>

            <!-- Right: Version History Button -->
            <v-btn
              v-if="
                projectDetail.status === 'SUBMITTED' ||
                projectDetail.status === 'APPROVED' ||
                projectDetail.status === 'COMPLETED' ||
                projectDetail.status === 'REJECTED' ||
                projectDetail.status === 'DELETED'
              "
              color="grey"
              variant="outlined"
              @click="openVersionHistoryModal"
              class="text-none"
            >
              バージョン履歴
            </v-btn>
          </div>
        </v-card-text>
      </v-card>

      <!-- Section 2: Project Header -->
      <div class="d-flex justify-space-between align-center mb-4">
        <div>
          <h1 class="text-h4 font-weight-bold">
            {{ projectDetail.projectCode }} {{ projectDetail.projectName }}
          </h1>
        </div>
        <v-chip :color="getStatusColor(projectDetail.status)" size="small">
          {{ getStatusLabel(projectDetail.status) }}
        </v-chip>
      </div>

      <!-- Section 3: Step 1 - 基本情報 (Expandable, default: expanded) -->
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
            <v-row>
              <v-col cols="12" md="6">
                <v-table density="compact">
                  <tbody>
                    <tr>
                      <td class="font-weight-bold" style="width: 150px">工事コード</td>
                      <td>{{ projectDetail.projectCode }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">工事名称</td>
                      <td>{{ projectDetail.projectName }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">客先</td>
                      <td>{{ projectDetail.customer }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">工事場所</td>
                      <td>{{ projectDetail.location }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">工事期間</td>
                      <td>{{ projectDetail.startDate }} ~ {{ projectDetail.endDate }}</td>
                    </tr>
                  </tbody>
                </v-table>
              </v-col>
              <v-col cols="12" md="6">
                <v-table density="compact">
                  <tbody>
                    <tr>
                      <td class="font-weight-bold" style="width: 150px">請負金額</td>
                      <td>{{ formatCurrency(projectDetail.contractAmount) }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">営業担当</td>
                      <td>{{ projectDetail.salesPerson }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">工事責任者</td>
                      <td>{{ projectDetail.constructionManager }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">工事担当者</td>
                      <td>{{ projectDetail.createdBy }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">作成日時</td>
                      <td>{{ projectDetail.createdAt.toLocaleString('ja-JP') }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">更新日時</td>
                      <td>{{ projectDetail.updatedAt.toLocaleString('ja-JP') }}</td>
                    </tr>
                  </tbody>
                </v-table>
              </v-col>
            </v-row>

            <!-- Section 1.7: 帳票設定 (Form Settings) -->
            <div class="mb-4 pt-4 border-t">
              <h4 class="text-subtitle-1 font-weight-bold mb-3">【帳票設定】</h4>
              <v-table density="compact" class="summary-table">
                <tbody>
                  <tr>
                    <td class="font-weight-bold">緊急連絡表設定</td>
                    <td>{{ '-' }}</td>
                    <td class="font-weight-bold">作業者名簿・資格一覧表</td>
                    <td>{{ '-' }}</td>
                  </tr>
                  <tr>
                    <td class="font-weight-bold">作業指示書・KYM実施記録</td>
                    <td>{{ '-' }}</td>
                    <td class="font-weight-bold">各社指定帳票</td>
                    <td>{{ '-' }}</td>
                  </tr>
                </tbody>
              </v-table>
            </div>
          </v-card-text>
        </v-expand-transition>
      </v-card>

      <!-- Section 4: Step 2 - 作業日程 (Expandable, default: expanded in v6.4) -->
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
            <v-row>
              <v-col cols="12" md="4">
                <v-card variant="outlined">
                  <v-card-text class="text-center">
                    <div class="text-h4 text-primary">
                      {{ projectDetail.totalWorkDays || 0 }}
                    </div>
                    <div class="text-caption">総作業日数</div>
                  </v-card-text>
                </v-card>
              </v-col>
              <v-col cols="12" md="4">
                <v-card variant="outlined">
                  <v-card-text class="text-center">
                    <div class="text-h4 text-success">
                      {{ projectDetail.totalPersonnelDays || 0 }}
                    </div>
                    <div class="text-caption">総人日数</div>
                  </v-card-text>
                </v-card>
              </v-col>
              <v-col cols="12" md="4">
                <v-card variant="outlined">
                  <v-card-text class="text-center">
                    <div class="text-h4 text-warning">
                      {{ projectDetail.peakPersonnel || 0 }}
                    </div>
                    <div class="text-caption">ピーク人員</div>
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>
            <!-- Note: Gantt chart visualization would be embedded here -->
            <v-alert type="info" variant="tonal" density="compact" class="mt-4">
              <v-icon start>mdi-information</v-icon>
              ガントチャートの詳細表示は Step 2 で確認できます
            </v-alert>
          </v-card-text>
        </v-expand-transition>
      </v-card>

      <!-- Section 5: Step 3 - RA方式 (Expandable, default: expanded in v6.4) -->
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
            <v-alert
              :type="projectDetail.raMode === 'FULL_RA' ? 'info' : 'warning'"
              variant="tonal"
              density="comfortable"
            >
              <v-icon start>{{
                projectDetail.raMode === 'FULL_RA' ? 'mdi-shield-check' : 'mdi-file-upload'
              }}</v-icon>
              <strong>選択されたRA方式:</strong>
              {{ projectDetail.raMode === 'FULL_RA' ? '本格RA (Full RA)' : '簡易RA (Simple RA)' }}
            </v-alert>

            <div v-if="projectDetail.raMode === 'FULL_RA'" class="mt-4">
              <p class="text-body-1">
                本格RAでは、Step 4で前提条件を入力し、Step
                5で危険源分析を実施します。詳細なリスク評価と低減対策を記録できます。
              </p>
            </div>

            <div v-else class="mt-4">
              <p class="text-body-1">
                簡易RAでは、客先指定のRA帳票ファイルをアップロードします。Step
                4-5はスキップされます。
              </p>
              <v-card v-if="projectDetail.uploadedFileName" variant="outlined" class="pa-4 mt-4">
                <div class="d-flex align-center justify-space-between flex-wrap gap-3">
                  <div class="d-flex align-center">
                    <v-icon size="48" color="secondary" class="mr-4">mdi-file-upload</v-icon>
                    <div>
                      <div class="text-h6 font-weight-bold">
                        {{ projectDetail.uploadedFileName }}
                      </div>
                      <div class="text-caption text-grey">
                        {{ formatFileSize(projectDetail.uploadedFileSize || 0) }}
                        <span v-if="projectDetail.uploadedAt">
                          - {{ projectDetail.uploadedAt.toLocaleString('ja-JP') }}
                        </span>
                      </div>
                    </div>
                  </div>
                  <v-btn color="secondary" variant="elevated">
                    <v-icon start>mdi-download</v-icon>
                    ダウンロード
                  </v-btn>
                </div>
              </v-card>
            </div>
          </v-card-text>
        </v-expand-transition>
      </v-card>

      <!-- Section 6: Step 4 - 前提条件 (Expandable, default: expanded, FULL_RA only) -->
      <v-card v-if="projectDetail.raMode === 'FULL_RA'" elevation="2" class="mb-4">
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
            <v-table density="compact" class="mb-4">
              <tbody>
                <tr>
                  <td class="font-weight-bold" style="width: 120px">管理番号</td>
                  <td style="width: 160px">{{ raPreconditionDetail.header['管理番号'] }}</td>
                  <td class="font-weight-bold" style="width: 120px">工事場所</td>
                  <td style="width: 160px">{{ raPreconditionDetail.header['工事場所'] }}</td>
                  <td class="font-weight-bold" style="width: 120px">安全管理者</td>
                  <td>{{ raPreconditionDetail.header['安全管理者'] }}</td>
                </tr>
                <tr>
                  <td class="font-weight-bold">工事名称</td>
                  <td>{{ raPreconditionDetail.header['工事名称'] }}</td>
                  <td class="font-weight-bold">工期</td>
                  <td>{{ raPreconditionDetail.header['工期'] }}</td>
                  <td class="font-weight-bold">作業責任者</td>
                  <td>{{ raPreconditionDetail.header['作業責任者'] }}</td>
                </tr>
              </tbody>
            </v-table>

            <div v-for="cat in raPreconditionDetail.categories" :key="cat.title" class="mb-4">
              <div class="font-weight-bold mb-2">{{ cat.title }}</div>
              <div class="text-body-2">
                <div v-for="(line, idx) in cat.lines" :key="idx">{{ line }}</div>
              </div>
            </div>

            <v-alert type="info" variant="tonal" density="compact" class="mt-2">
              <v-icon start>mdi-information</v-icon>
              前提条件は合計 {{ projectDetail.preconditionCount || 0 }} 件登録されています
            </v-alert>
          </v-card-text>
        </v-expand-transition>
      </v-card>

      <!-- Section 7: Step 5 - RA記録表 (Expandable, default: expanded, FULL_RA only) -->
      <v-card elevation="2" class="mb-4">
        <v-card-title
          class="bg-error text-white cursor-pointer"
          @click="expandedSections.step5 = !expandedSections.step5"
        >
          <v-icon start>{{
            expandedSections.step5 ? 'mdi-chevron-down' : 'mdi-chevron-right'
          }}</v-icon>
          Step 5: RA記録表
        </v-card-title>
        <v-expand-transition>
          <v-card-text v-show="expandedSections.step5" class="pa-4">
            <template v-if="projectDetail.raMode === 'FULL_RA'">
              <v-row>
                <!-- Work Process Count -->
                <v-col cols="12" sm="6" md="3">
                  <v-card
                    variant="outlined"
                    class="cursor-pointer hover-card"
                    @click="showWorkProcessModal = true"
                  >
                    <v-card-text class="text-center pa-4">
                      <v-icon size="48" color="warning">mdi-cogs</v-icon>
                      <div class="text-h4 text-warning mt-2">
                        {{ projectDetail.workProcessCount || 0 }}
                      </div>
                      <div class="text-body-2 font-weight-medium mt-1">作業工程</div>
                      <div class="text-caption text-grey">クリックして詳細表示</div>
                    </v-card-text>
                  </v-card>
                </v-col>

                <!-- Hazard Count -->
                <v-col cols="12" sm="6" md="3">
                  <v-card
                    variant="outlined"
                    class="cursor-pointer hover-card"
                    @click="showHazardModal = true"
                  >
                    <v-card-text class="text-center pa-4">
                      <v-icon size="48" color="error">mdi-alert</v-icon>
                      <div class="text-h4 text-error mt-2">
                        {{ projectDetail.hazardCount || 0 }}
                      </div>
                      <div class="text-body-2 font-weight-medium mt-1">危険源</div>
                      <div class="text-caption text-grey">クリックして詳細表示</div>
                    </v-card-text>
                  </v-card>
                </v-col>

                <!-- Mitigation Count -->
                <v-col cols="12" sm="6" md="3">
                  <v-card
                    variant="outlined"
                    class="cursor-pointer hover-card"
                    @click="showMitigationModal = true"
                  >
                    <v-card-text class="text-center pa-4">
                      <v-icon size="48" color="success">mdi-shield-check</v-icon>
                      <div class="text-h4 text-success mt-2">
                        {{ projectDetail.mitigationCount || 0 }}
                      </div>
                      <div class="text-body-2 font-weight-medium mt-1">低減対策</div>
                      <div class="text-caption text-grey">クリックして詳細表示</div>
                    </v-card-text>
                  </v-card>
                </v-col>

                <!-- Attachments Count -->
                <v-col cols="12" sm="6" md="3">
                  <v-card
                    variant="outlined"
                    class="cursor-pointer hover-card"
                    @click="showAttachmentsModal = true"
                  >
                    <v-card-text class="text-center pa-4">
                      <v-icon size="48" color="grey-darken-2">mdi-attachment</v-icon>
                      <div class="text-h4 text-grey-darken-2 mt-2">
                        {{ attachments.length }}
                      </div>
                      <div class="text-body-2 font-weight-medium mt-1">添付</div>
                      <div class="text-caption text-grey">クリックして詳細表示</div>
                    </v-card-text>
                  </v-card>
                </v-col>
              </v-row>

              <div class="mt-6">
                <div v-for="group in hazardGroups" :key="group.title" class="mb-6">
                  <div class="font-weight-bold mb-2">{{ group.title }}</div>
                  <v-data-table
                    :headers="hazardHeaders"
                    :items="group.items"
                    density="compact"
                    class="elevation-0"
                    hide-default-footer
                  ></v-data-table>
                </div>
              </div>
            </template>
            <template v-else>
              <p class="text-grey mb-4">客先専用RA書式</p>
              <v-card v-if="projectDetail.uploadedFileName" variant="outlined" class="pa-4 mb-4">
                <div class="d-flex align-center justify-space-between flex-wrap gap-3">
                  <div class="d-flex align-center">
                    <v-icon size="48" color="secondary" class="mr-4">mdi-file-upload</v-icon>
                    <div>
                      <div class="text-h6 font-weight-bold">
                        {{ projectDetail.uploadedFileName }}
                      </div>
                      <div class="text-caption text-grey">
                        {{ formatFileSize(projectDetail.uploadedFileSize || 0) }}
                        <span v-if="projectDetail.uploadedAt">
                          - {{ projectDetail.uploadedAt.toLocaleString('ja-JP') }}
                        </span>
                      </div>
                    </div>
                  </div>
                  <v-btn color="secondary" variant="elevated">
                    <v-icon start>mdi-download</v-icon>
                    ダウンロード
                  </v-btn>
                </div>
              </v-card>
              <v-alert type="warning" variant="tonal" density="compact">
                ※HTMLで表示できないため、DLしてファイルを開いて確認してください
              </v-alert>
            </template>
          </v-card-text>
        </v-expand-transition>
      </v-card>

      <!-- Section 8: RA Meeting Status -->
      <v-card elevation="2" class="mb-4">
        <v-card-title class="bg-info text-white">
          <v-icon start>mdi-account-group</v-icon>
          【RAミーティング】
        </v-card-title>
        <v-card-text class="pa-4">
          <div class="d-flex align-center">
            <span class="text-body-1 font-weight-bold mr-3">ステータス:</span>
            <v-chip :color="getRaMeetingStatusColor(raMeetingStatus)" variant="flat" size="large">
              {{ getRaMeetingStatusLabel(raMeetingStatus) }}
            </v-chip>
          </div>
        </v-card-text>
      </v-card>

      <!-- Section 9: Approval Route -->
      <v-card elevation="2" class="mb-4">
        <v-card-title class="bg-success text-white">
          <v-icon start>mdi-route</v-icon>
          【承認ルート】
        </v-card-title>
        <v-card-text class="pa-4">
          <div class="d-flex justify-space-around align-center approval-route mb-4">
            <v-card
              v-for="(step, index) in approvalRoute"
              :key="step.level"
              flat
              outlined
              class="approval-step"
            >
              <v-card-text class="text-center pa-4">
                <h4 class="text-subtitle-1 font-weight-bold mb-2">{{ step.position }}</h4>
                <p class="text-body-2">{{ step.approverName }}</p>
                <v-chip
                  v-if="step.status === 'APPROVED'"
                  color="success"
                  size="small"
                  variant="flat"
                  class="mt-2"
                >
                  <v-icon start size="small">mdi-check</v-icon>
                  承認済
                </v-chip>
              </v-card-text>
              <v-icon v-if="index < approvalRoute.length - 1" class="approval-arrow" color="grey"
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

      <!-- Section 10: Approval History -->
      <v-card elevation="2" class="mb-4">
        <v-card-title>
          <v-icon start>mdi-history</v-icon>
          【承認履歴】
        </v-card-title>
        <v-card-text class="pa-4">
          <div v-if="approvalHistoryCount > 0" class="mb-3">
            <div class="d-flex justify-space-between align-center mb-3">
              <span class="text-body-1 font-weight-bold">({{ approvalHistoryCount }}件)</span>
              <v-btn
                v-if="
                  projectDetail.status === 'APPROVED' ||
                  projectDetail.status === 'COMPLETED' ||
                  projectDetail.status === 'REJECTED' ||
                  projectDetail.status === 'DELETED'
                "
                color="primary"
                variant="text"
                size="small"
                @click="handleViewApprovalHistory"
                class="text-none"
              >
                詳細を見る
                <v-icon end>mdi-arrow-right</v-icon>
              </v-btn>
            </div>
            <v-list density="compact">
              <v-list-item
                v-for="(item, index) in approvalHistory.slice(0, 3)"
                :key="index"
                class="px-0"
              >
                <template #prepend>
                  <v-icon
                    :color="item.status === 'APPROVED' ? 'success' : 'grey'"
                    size="small"
                    class="mr-2"
                  >
                    {{ item.status === 'APPROVED' ? 'mdi-check-circle' : 'mdi-clock-outline' }}
                  </v-icon>
                </template>
                <v-list-item-title>
                  <span v-if="item.approvedAt">
                    {{ new Date(item.approvedAt).toLocaleString('ja-JP') }}
                  </span>
                  <span v-else>{{ projectDetail.createdAt.toLocaleString('ja-JP') }}</span>
                  {{ item.approverName }}({{ item.position }})
                  <span v-if="item.status === 'APPROVED'"> 承認</span>
                  <span v-else-if="item.status === 'PENDING'"> 申請</span>
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </div>
          <div v-else class="text-body-2 text-grey">承認履歴はありません</div>
        </v-card-text>
      </v-card>

      <!-- Section 6: Delete Approval Status Banner (if DELETE_WAITING) -->
      <v-alert
        v-if="projectDetail.status === 'DELETE_WAITING'"
        type="warning"
        variant="tonal"
        density="comfortable"
        class="mb-4"
      >
        <v-icon start>mdi-alert</v-icon>
        <strong>削除申請中:</strong>
        このプロジェクトは削除申請中です。承認者の承認をお待ちください。
      </v-alert>

      <!-- Section 11: Export Buttons (v6.3) - APPROVED/COMPLETED only -->
      <v-card
        v-if="projectDetail.status === 'APPROVED' || projectDetail.status === 'COMPLETED'"
        elevation="2"
        class="pa-4 mb-4"
      >
        <h3 class="text-h6 font-weight-bold mb-3">【Export】</h3>
        <div class="d-flex gap-2 flex-wrap">
          <v-btn color="black" variant="elevated" @click="handleSignboardExport" class="text-none">
            <v-icon start>mdi-file-excel</v-icon>
            工事看板Excel出力
          </v-btn>
          <v-btn color="black" variant="elevated" class="text-none">
            <v-icon start>mdi-file-excel</v-icon>
            RA記録（提出用）
          </v-btn>
          <v-btn color="black" variant="elevated" class="text-none">
            <v-icon start>mdi-file-excel</v-icon>
            RA記録（表示用）
          </v-btn>
        </div>
      </v-card>

      <!-- Section 7.5: Insurance Registration Status (GA only) -->
      <v-card v-if="userIsGA" elevation="2" class="pa-4 mb-4">
        <div class="d-flex justify-space-between align-center mb-3">
          <h3 class="text-h6 font-weight-bold">労災保険登録状況</h3>
          <v-chip :color="getInsuranceStatusColor(projectDetail.insuranceStatus)" size="small">
            {{ getInsuranceStatusLabel(projectDetail.insuranceStatus) }}
          </v-chip>
        </div>
        <div class="d-flex gap-2">
          <v-btn color="primary" variant="elevated" @click="handleInsuranceEdit" class="text-none">
            <v-icon start>mdi-shield-edit</v-icon>
            登録ステータス変更
          </v-btn>
        </div>
      </v-card>

      <!-- Section 12: Action Buttons (v6.3) -->
      <v-card elevation="2" class="pa-4">
        <h3 class="text-h6 font-weight-bold mb-3">【アクション】</h3>
        <div class="d-flex gap-2 flex-wrap">
          <!-- Copy (all statuses except DELETED) -->
          <v-btn
            v-if="projectDetail.status !== 'DELETED'"
            color="grey"
            variant="outlined"
            class="text-none"
            prepend-icon="mdi-content-copy"
            @click="handleCopyProject"
          >
            複製
          </v-btn>

          <!-- DRAFT: [編集] [削除] -->
          <template v-if="projectDetail.status === 'DRAFT'">
            <v-btn
              color="black"
              variant="elevated"
              @click="handleEdit"
              class="text-none"
              :class="{ 'highlight-button': shouldHighlightCreate }"
            >
              編集
            </v-btn>
            <v-btn
              color="grey"
              variant="outlined"
              @click="showDeleteConfirmModal = true"
              class="text-none"
            >
              削除
            </v-btn>
          </template>

          <!-- AWAITING_SUBMISSION: [編集] [申請] [削除申請] -->
          <template v-else-if="projectDetail.status === 'AWAITING_SUBMISSION'">
            <v-btn
              color="black"
              variant="elevated"
              @click="handleEdit"
              class="text-none"
              :class="{ 'highlight-button': shouldHighlightCreate }"
            >
              編集
            </v-btn>
            <v-btn
              v-if="userIsApprover"
              color="black"
              variant="elevated"
              @click="handleSubmit"
              class="text-none"
            >
              申請
            </v-btn>
            <v-btn
              color="grey"
              variant="outlined"
              @click="showDeleteRequestModal = true"
              class="text-none"
            >
              削除申請
            </v-btn>
          </template>

          <!-- SUBMITTED: v6.4 - view only here (複製のみ / delete approval via UI-031) -->
          <template v-else-if="projectDetail.status === 'SUBMITTED'"></template>

          <!-- APPROVED: [編集] [完了登録] [削除申請] -->
          <template v-else-if="projectDetail.status === 'APPROVED'">
            <v-btn
              color="black"
              variant="elevated"
              @click="handleEdit"
              class="text-none"
              :class="{ 'highlight-button': shouldHighlightCreate }"
            >
              編集
            </v-btn>
            <v-btn color="black" variant="elevated" @click="openCompleteModal" class="text-none">
              完了登録
            </v-btn>
            <v-btn
              color="grey"
              variant="outlined"
              @click="showDeleteRequestModal = true"
              class="text-none"
            >
              削除申請
            </v-btn>
          </template>

          <!-- DELETE_WAITING: v6.4 - view only (delete approval via UI-031) -->
          <template v-else-if="projectDetail.status === 'DELETE_WAITING'"></template>

          <!-- COMPLETED: No action buttons (複製のみ, export buttons are shown above) -->

          <!-- REJECTED: [編集] [削除] -->
          <template v-else-if="projectDetail.status === 'REJECTED'">
            <v-btn
              color="black"
              variant="elevated"
              @click="handleEdit"
              class="text-none"
              :class="{ 'highlight-button': shouldHighlightCreate }"
            >
              編集
            </v-btn>
            <v-btn
              color="grey"
              variant="outlined"
              @click="showDeleteConfirmModal = true"
              class="text-none"
            >
              削除
            </v-btn>
          </template>

          <!-- DELETED: No actions (view only) -->
        </div>
      </v-card>

      <!-- Delete Request Dialog (DL-08-02: formerly UI-DLG-006) -->
      <DeleteRequestDialog
        v-model="showDeleteRequestModal"
        :project="projectDetail"
        @submit="handleRequestDeleteSubmit"
      />

      <!-- Delete Confirmation Modal (DL-08-01: formerly UI-DLG-002) -->
      <ConfirmationDialog
        v-model="showDeleteConfirmModal"
        action-name="削除"
        message="このプロジェクトを削除しますか？"
        ok-text="削除する"
        dangerous
        @confirm="confirmDeleteAction"
      />

      <!-- Completion Registration Modal (DL-06-03: formerly UI-DLG-003) -->
      <v-dialog v-model="showCompleteConfirmModal" max-width="600px" persistent>
        <v-card>
          <!-- Dialog Title (P-08-02: Modal Dialog) -->
          <v-card-title
            class="bg-success text-white d-flex align-center justify-space-between pa-4"
          >
            <div class="d-flex align-center text-h6">
              <v-icon start>mdi-check-circle</v-icon>
              工事完了登録
            </div>
            <v-btn
              icon="mdi-close"
              variant="text"
              size="small"
              color="white"
              @click="closeCompleteModal"
              :disabled="isSubmittingCompletion"
            ></v-btn>
          </v-card-title>

          <v-card-text class="pa-6">
            <!-- Warning Message -->
            <v-alert type="warning" variant="tonal" density="compact" class="mb-4">
              <v-icon start>mdi-alert</v-icon>
              ⚠️ 完了後は編集できません。この操作は取り消せません。
            </v-alert>

            <!-- Note -->
            <v-alert type="info" variant="tonal" density="compact" class="mb-4">
              <v-icon start>mdi-information</v-icon>
              承認なしで直接完了登録されます
            </v-alert>

            <!-- Form Fields (P-08-01: Form Entry) -->
            <div class="mb-4">
              <label class="text-body-2 font-weight-medium">
                完了日 <span class="text-error">*</span>
              </label>
              <v-text-field
                v-model="completionDate"
                type="date"
                variant="outlined"
                density="compact"
                :error-messages="completionDateError"
                :error="!!completionDateError"
                :disabled="isSubmittingCompletion"
                :max="today"
                class="mt-2"
                @blur="validateCompletionForm"
              ></v-text-field>
              <p v-if="!completionDateError" class="text-caption text-grey mt-1">
                過去の日付を選択できます。未来の日付は選択できません。
              </p>
            </div>

            <div class="mb-2">
              <label class="text-body-2 font-weight-medium"> 完了備考 </label>
              <v-textarea
                v-model="completionNote"
                placeholder="完了に関する備考を入力してください（任意）"
                variant="outlined"
                density="compact"
                rows="4"
                :counter="500"
                :maxlength="500"
                :disabled="isSubmittingCompletion"
                class="mt-2"
              ></v-textarea>
              <p class="text-caption text-grey mt-1">最大500文字まで入力できます</p>
            </div>
          </v-card-text>

          <!-- Actions (P-08-02: Modal Dialog) -->
          <v-divider></v-divider>
          <v-card-actions class="pa-4">
            <v-spacer></v-spacer>
            <!-- Cancel Button -->
            <v-btn
              color="default"
              variant="outlined"
              size="large"
              @click="closeCompleteModal"
              :disabled="isSubmittingCompletion"
              class="text-none"
            >
              キャンセル
            </v-btn>
            <!-- Register Button -->
            <v-btn
              color="success"
              variant="elevated"
              size="large"
              :disabled="!completionDate || isSubmittingCompletion"
              :loading="isSubmittingCompletion"
              @click="confirmCompleteAction"
              class="text-none"
            >
              <v-icon start>mdi-check</v-icon>
              登録
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>

      <!-- Success Modal (P-08-02: Modal Dialog) -->
      <v-dialog v-model="showSuccessModal" max-width="400px">
        <v-card class="text-center pa-6">
          <v-icon color="success" size="64" class="mb-4">mdi-check-circle</v-icon>
          <div class="text-h6 font-weight-bold mb-2">完了</div>
          <div class="text-body-1 mb-6">{{ successMessage }}</div>
          <v-btn color="black" block size="large" @click="showSuccessModal = false"> OK </v-btn>
        </v-card>
      </v-dialog>
    </div>

    <!-- Modals for FULL_RA Cards -->
    <!-- Precondition Modal -->
    <v-dialog v-model="showPreconditionModal" max-width="900px">
      <v-card>
        <v-card-title class="bg-primary text-white">
          <v-icon start>mdi-clipboard-check</v-icon>
          前提条件詳細
        </v-card-title>
        <v-card-text class="pa-4">
          <v-data-table
            :headers="[
              { title: 'カテゴリ', key: 'category' },
              { title: '項目', key: 'item' },
              { title: '仕様', key: 'specification' },
              { title: '数量', key: 'quantity' },
              { title: '単位', key: 'unit' }
            ]"
            :items="[
              {
                category: '使用機械',
                item: 'クレーン車',
                specification: '25t吊',
                quantity: 1,
                unit: '台'
              },
              {
                category: '使用材料',
                item: '鋼材',
                specification: 'SS400',
                quantity: 500,
                unit: 'kg'
              }
            ]"
            density="compact"
          ></v-data-table>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey" variant="text" @click="showPreconditionModal = false">閉じる</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Work Process Modal -->
    <v-dialog v-model="showWorkProcessModal" max-width="900px">
      <v-card>
        <v-card-title class="bg-warning text-white">
          <v-icon start>mdi-cogs</v-icon>
          作業工程詳細
        </v-card-title>
        <v-card-text class="pa-4">
          <v-data-table
            :headers="[
              { title: '工程No', key: 'no' },
              { title: '工程名', key: 'name' },
              { title: '作業内容', key: 'description' },
              { title: '期間', key: 'duration' }
            ]"
            :items="[
              { no: 1, name: '準備作業', description: '資材搬入・配置', duration: '1日' },
              { no: 2, name: '組立作業', description: '鉄骨組立', duration: '3日' }
            ]"
            density="compact"
          ></v-data-table>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey" variant="text" @click="showWorkProcessModal = false">閉じる</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Hazard Modal -->
    <v-dialog v-model="showHazardModal" max-width="900px">
      <v-card>
        <v-card-title class="bg-error text-white">
          <v-icon start>mdi-alert</v-icon>
          危険源詳細
        </v-card-title>
        <v-card-text class="pa-4">
          <v-data-table
            :headers="[
              { title: '危険源', key: 'hazard' },
              { title: 'リスクレベル', key: 'risk' },
              { title: '影響', key: 'impact' }
            ]"
            :items="[
              { hazard: '高所作業', risk: '高', impact: '墜落・転落' },
              { hazard: '重機接触', risk: '中', impact: '挟まれ・轢かれ' }
            ]"
            density="compact"
          ></v-data-table>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey" variant="text" @click="showHazardModal = false">閉じる</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Mitigation Modal -->
    <v-dialog v-model="showMitigationModal" max-width="900px">
      <v-card>
        <v-card-title class="bg-success text-white">
          <v-icon start>mdi-shield-check</v-icon>
          低減対策詳細
        </v-card-title>
        <v-card-text class="pa-4">
          <v-data-table
            :headers="[
              { title: '対策', key: 'measure' },
              { title: '責任者', key: 'responsible' },
              { title: 'ステータス', key: 'status' }
            ]"
            :items="[
              { measure: '安全帯着用の徹底', responsible: '現場監督', status: '実施中' },
              { measure: '重機作業エリアの明示', responsible: '安全管理者', status: '完了' }
            ]"
            density="compact"
          ></v-data-table>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey" variant="text" @click="showMitigationModal = false">閉じる</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Attachments Modal -->
    <v-dialog v-model="showAttachmentsModal" max-width="800px">
      <v-card>
        <v-card-title class="bg-grey-darken-2 text-white">
          <v-icon start>mdi-attachment</v-icon>
          添付ファイル詳細
        </v-card-title>
        <v-card-text class="pa-4">
          <v-list>
            <v-list-item v-for="file in attachments" :key="file.id">
              <template #prepend>
                <v-icon>mdi-file-document</v-icon>
              </template>
              <v-list-item-title>{{ file.fileName }}</v-list-item-title>
              <v-list-item-subtitle>
                {{ formatFileSize(file.fileSize) }} - {{ file.uploadedAt.toLocaleString('ja-JP') }}
              </v-list-item-subtitle>
              <template #append>
                <v-btn icon="mdi-download" variant="text" size="small"></v-btn>
              </template>
            </v-list-item>
          </v-list>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey" variant="text" @click="showAttachmentsModal = false">閉じる</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Route Override Modal (Admin only, SUBMITTED status) -->
    <v-dialog v-model="showRouteOverrideModal" max-width="700px" persistent>
      <v-card>
        <v-card-title class="bg-primary text-white">
          <v-icon start>mdi-route</v-icon>
          承認経路変更
        </v-card-title>
        <v-card-text class="pa-6">
          <!-- Current Approvers -->
          <div class="mb-6">
            <h4 class="text-subtitle-1 font-weight-bold mb-3">現在の承認者:</h4>
            <v-list density="compact" variant="outlined">
              <v-list-item v-for="(approver, index) in approvalHistory" :key="index">
                <v-list-item-title>
                  {{ approver.position }}: {{ approver.approverName }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </div>

          <!-- Change Reason (Required) -->
          <div class="mb-4">
            <label class="text-body-2 font-weight-bold mb-2 d-block">
              変更理由 <span class="text-error">*</span>
            </label>
            <v-textarea
              v-model="routeOverrideReason"
              placeholder="変更理由を入力してください"
              variant="outlined"
              density="compact"
              rows="3"
              :error-messages="routeOverrideError"
              :error="!!routeOverrideError"
              :disabled="isSubmittingRouteOverride"
            ></v-textarea>
          </div>

          <!-- Change Target -->
          <div class="mb-4">
            <label class="text-body-2 font-weight-bold mb-2 d-block">変更対象</label>
            <v-select
              v-model="routeOverrideTarget"
              :items="approvalHistory.map((a, i) => ({ title: a.position, value: i }))"
              variant="outlined"
              density="compact"
              :disabled="isSubmittingRouteOverride"
              hide-details
            ></v-select>
          </div>

          <!-- New Approver -->
          <div class="mb-4">
            <label class="text-body-2 font-weight-bold mb-2 d-block">新承認者</label>
            <v-select
              v-model="routeOverrideNewApprover"
              :items="['山本花子', '佐藤三郎', '鈴木四郎']"
              variant="outlined"
              density="compact"
              :disabled="isSubmittingRouteOverride"
              hide-details
            ></v-select>
          </div>
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-spacer></v-spacer>
          <v-btn
            color="default"
            variant="outlined"
            @click="showRouteOverrideModal = false"
            :disabled="isSubmittingRouteOverride"
            class="text-none"
          >
            キャンセル
          </v-btn>
          <v-btn
            color="black"
            variant="elevated"
            @click="submitRouteOverride"
            :loading="isSubmittingRouteOverride"
            class="text-none"
          >
            変更保存
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Version History Modal (DL-03-02: formerly UI-DLG-011) -->
    <VersionHistoryModal
      v-model="showVersionHistoryModal"
      :project-code="projectDetail?.projectCode || ''"
      :project-name="projectDetail?.projectName || ''"
      :current-version="projectDetail?.version || 1"
      @select-version="handleVersionSelect"
      @compare-versions="handleVersionCompare"
    />

    <!-- Insurance Edit Modal (GA only) -->
    <InsuranceEditModal
      v-if="userIsGA"
      v-model="showInsuranceEditModal"
      :initial="mockInsuranceData"
      @saved="handleInsuranceSaved"
    />

    <!-- Project Signboard Export Dialog (DL-03-04: formerly UI-DLG-020) -->
    <ProjectSignboardExportDialog v-model="showSignboardExportModal" :project="projectDetail" />
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/project-detail-view.scss';
</style>
