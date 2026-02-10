<script setup lang="ts">
/**
 * UI-031: Approve/Reject Screen (v5.7)
 * Main approval view - single vertical page (all steps visible)
 */
import { onMounted, ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { formatCurrency } from '@/common/helpers/helpers'
import { useApprovalController } from '../controller/controller'
import ConfirmationDialog from '@/common/components/ConfirmationDialog.vue'

const route = useRoute()
const approvalController = useApprovalController()

const {
  projectData,
  approvers,
  actionData,
  isLoading,
  isSaving,
  isDeleteApprovalMode,
  currentApprovalStageLabel
} = storeToRefs(approvalController)
const { initialize, handleApprove, handleReject, handleViewVersionHistory, handleCancel } =
  approvalController

// Modal states for RA detail cards
const showPreconditionModal = ref(false)
const showWorkProcessModal = ref(false)
const showHazardModal = ref(false)
const showMitigationModal = ref(false)
const showAttachmentsModal = ref(false)

// Confirmation dialogs
const showApproveDialog = ref(false)
const showRejectDialog = ref(false)

// Validation
const canReject = computed(() => {
  // Reject requires comment with min 1 char
  return actionData.value.comment && actionData.value.comment.length >= 1
})

// Expandable sections (v6.0)
// Default expanded: Step 1, Step 4, Step 5
const expandedSteps = ref<number[]>([1, 4, 5])

// Mock RA detail data (controller currently provides only counts)
const raPreconditionDetail = computed(() => {
  return {
    header: {
      管理番号: '5555',
      工事場所: projectData.value?.location ?? '-',
      安全管理者: '高橋',
      工事名称: projectData.value?.projectName ?? '-',
      工期: projectData.value?.period ?? '-',
      作業責任者: '電機'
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

const handleApproveClick = () => {
  showApproveDialog.value = true
}

const handleRejectClick = () => {
  if (!canReject.value) {
    alert('却下する場合は、コメントを入力してください')
    return
  }
  showRejectDialog.value = true
}

const confirmApprove = async () => {
  showApproveDialog.value = false
  await handleApprove()
}

const confirmReject = async () => {
  showRejectDialog.value = false
  await handleReject()
}

onMounted(() => {
  const projectCode = route.params.projectCode as string
  if (projectCode) {
    void initialize(projectCode)
  }
})
</script>

<template>
  <div class="approval-container">
    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <!-- Main Content -->
    <div v-else-if="projectData">
      <!-- Header -->
      <div class="d-flex justify-space-between align-center mb-4">
        <h1 class="text-h4 font-weight-bold">承認待ちの工事</h1>
        <v-btn color="default" variant="outlined" @click="handleCancel" class="text-none">
          <v-icon start>mdi-arrow-left</v-icon>
          戻る
        </v-btn>
      </div>

      <!-- Mode A: Project Approval (v5.7 - Single Vertical Page) -->
      <template v-if="!isDeleteApprovalMode">
        <!-- Project Header (v6.0) -->
        <v-card elevation="2" class="mb-4">
          <v-card-text class="pa-4 d-flex justify-space-between align-center">
            <div>
              <h2 class="text-h5 font-weight-bold">
                工事コード: {{ projectData.projectCode }} 工事名称: {{ projectData.projectName }}
              </h2>
            </div>
            <v-chip color="primary" size="large" variant="flat">申請中</v-chip>
          </v-card-text>
        </v-card>

        <!-- Steps (v6.0: Expandable sections) -->
        <v-expansion-panels v-model="expandedSteps" multiple variant="accordion" class="mb-4">
          <!-- Step 1 -->
          <v-expansion-panel :value="1">
            <v-expansion-panel-title>
              <v-icon class="mr-2">mdi-file-document</v-icon>
              Step 1: 基本情報
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <v-row>
                <v-col cols="12" md="6">
                  <v-table density="compact">
                    <tbody>
                      <tr>
                        <td class="font-weight-bold" style="width: 150px">工事期間</td>
                        <td>{{ projectData.period }}</td>
                      </tr>
                      <tr>
                        <td class="font-weight-bold">請負金額</td>
                        <td>{{ formatCurrency(projectData.contractAmount) }}</td>
                      </tr>
                      <tr>
                        <td class="font-weight-bold">CM</td>
                        <td>{{ projectData.constructionManager }}</td>
                      </tr>
                      <tr>
                        <td class="font-weight-bold">工事担当者</td>
                        <td>-</td>
                      </tr>
                    </tbody>
                  </v-table>
                </v-col>
                <v-col cols="12" md="6">
                  <v-table density="compact">
                    <tbody>
                      <tr>
                        <td class="font-weight-bold" style="width: 150px">客先</td>
                        <td>{{ projectData.customer }}</td>
                      </tr>
                      <tr>
                        <td class="font-weight-bold">工事場所</td>
                        <td>{{ projectData.location }}</td>
                      </tr>
                      <tr>
                        <td class="font-weight-bold">申請日</td>
                        <td>{{ projectData.submittedDate?.toLocaleDateString('ja-JP') }}</td>
                      </tr>
                      <tr>
                        <td class="font-weight-bold">リスク管理フラグ</td>
                        <td>感電, 重量物, 墜落・転落</td>
                      </tr>
                    </tbody>
                  </v-table>
                </v-col>
              </v-row>
            </v-expansion-panel-text>
          </v-expansion-panel>

          <!-- Step 2 -->
          <v-expansion-panel :value="2">
            <v-expansion-panel-title>
              <v-icon class="mr-2">mdi-calendar-clock</v-icon>
              Step 2: 作業日程
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <p class="text-grey mb-2">作業工程情報（閲覧専用）</p>
              <p class="text-caption mb-4">工事期間: {{ projectData.period }}</p>
              <v-alert type="info" variant="tonal" density="compact">日別合計: 表示</v-alert>
            </v-expansion-panel-text>
          </v-expansion-panel>

          <!-- Step 3 -->
          <v-expansion-panel :value="3">
            <v-expansion-panel-title>
              <v-icon class="mr-2">mdi-clipboard-check</v-icon>
              Step 3: 前提条件確認
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <p class="text-grey">前提条件の回答（閲覧専用）</p>
            </v-expansion-panel-text>
          </v-expansion-panel>

          <!-- Step 4 -->
          <v-expansion-panel :value="4">
            <v-expansion-panel-title>
              <v-icon class="mr-2">mdi-table</v-icon>
              Step 4: RA前提条件表
            </v-expansion-panel-title>
            <v-expansion-panel-text>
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
            </v-expansion-panel-text>
          </v-expansion-panel>

          <!-- Step 5 -->
          <v-expansion-panel :value="5">
            <v-expansion-panel-title>
              <v-icon class="mr-2">mdi-alert</v-icon>
              Step 5: RA危険源分析
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <template v-if="projectData.raMode === 'FULL_RA'">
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
              </template>
              <template v-else>
                <p class="text-grey mb-4">客先専用RA書式</p>
                <v-btn
                  color="primary"
                  variant="elevated"
                  prepend-icon="mdi-download"
                  @click="() => {}"
                  class="text-none mb-2"
                >
                  ダウンロード: customer_ra_20251201.xlsx
                </v-btn>
                <v-alert type="warning" variant="tonal" density="compact">
                  ※HTMLで表示できないため、DLしてファイルを開いて確認してください
                </v-alert>
              </template>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>

        <!-- CM Comment (v5.7) -->
        <v-card elevation="2" class="mb-4">
          <v-card-title class="bg-grey-lighten-2">
            <v-icon start>mdi-comment-text</v-icon>
            【CMコメント】
          </v-card-title>
          <v-card-text class="pa-4">
            <p class="text-body-1">{{ projectData.cmComment || '（コメントなし）' }}</p>
          </v-card-text>
        </v-card>

        <!-- Version Link (v5.6) -->
        <v-card v-if="projectData.version && projectData.version > 1" elevation="2" class="mb-4">
          <v-card-text class="pa-4">
            <v-btn
              color="grey"
              variant="outlined"
              @click="handleViewVersionHistory"
              class="text-none"
            >
              <v-icon start>mdi-history</v-icon>
              バージョン履歴を表示 (現在: v{{ projectData.version }})
            </v-btn>
          </v-card-text>
        </v-card>

        <!-- Approvers Display (First-Approve-Wins) (v5.7) -->
        <v-card elevation="2" class="mb-4">
          <v-card-title class="bg-grey-lighten-2">
            <v-icon start>mdi-account-multiple-check</v-icon>
            【承認ルート】
          </v-card-title>
          <v-card-text class="pa-4">
            <div class="d-flex align-center flex-wrap gap-2">
              <span v-for="(approver, idx) in approvers" :key="approver.level">
                <span class="font-weight-bold">{{ approver.position }}</span
                >: {{ approver.name }}
                <span v-if="idx < approvers.length - 1" class="mx-2">|</span>
              </span>
            </div>
            <v-alert type="info" variant="tonal" density="compact" class="mt-3">
              ※いずれか1名の承認で完了
            </v-alert>
          </v-card-text>
        </v-card>

        <!-- Comment Section (v5.7 - 署名 removed) -->
        <v-card elevation="2" class="mb-4">
          <v-card-title class="bg-grey-lighten-2">
            <v-icon start>mdi-comment-text</v-icon>
            【承認コメント】 (却下時は必須)
          </v-card-title>
          <v-card-text class="pa-4">
            <v-textarea
              v-model="actionData.comment"
              label="承認コメント (却下時は必須)"
              variant="outlined"
              rows="4"
              hint="承認: 任意 / 却下: 必須"
              counter
              maxlength="500"
            ></v-textarea>
          </v-card-text>
        </v-card>

        <!-- Action Buttons (v5.7 - 署名 removed) -->
        <v-card elevation="2" class="pa-4">
          <div class="d-flex justify-end gap-4">
            <v-btn
              color="black"
              variant="outlined"
              size="large"
              @click="handleRejectClick"
              :loading="isSaving"
              :disabled="!canReject"
              class="text-none"
            >
              <v-icon start>mdi-close-circle</v-icon>
              却下
            </v-btn>
            <v-btn
              color="black"
              variant="elevated"
              size="large"
              @click="handleApproveClick"
              :loading="isSaving"
              class="text-none"
            >
              <v-icon start>mdi-check-circle</v-icon>
              承認
            </v-btn>
          </div>
        </v-card>

        <!-- Confirmation Dialogs -->
        <ConfirmationDialog
          v-model="showApproveDialog"
          action-name="承認"
          message="この工事を承認しますか？"
          ok-text="承認"
          cancel-text="キャンセル"
          @confirm="confirmApprove"
          @cancel="showApproveDialog = false"
        />

        <ConfirmationDialog
          v-model="showRejectDialog"
          action-name="却下"
          message="却下して工事責任者に差し戻しますか？"
          ok-text="却下"
          cancel-text="キャンセル"
          :dangerous="true"
          @confirm="confirmReject"
          @cancel="showRejectDialog = false"
        />
      </template>

      <!-- Mode B: Delete Approval (v5.6) -->
      <template v-else>
        <!-- Project Summary (v5.6) -->
        <v-card elevation="2" class="mb-4">
          <v-card-title class="bg-grey-lighten-2">
            <v-icon start>mdi-file-document</v-icon>
            工事概要
          </v-card-title>
          <v-card-text class="pa-4">
            <v-row>
              <v-col cols="12" md="6">
                <v-table density="compact">
                  <tbody>
                    <tr>
                      <td class="font-weight-bold" style="width: 150px">工事コード</td>
                      <td>{{ projectData.projectCode }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">工事名称</td>
                      <td>{{ projectData.projectName }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">客先</td>
                      <td>{{ projectData.customer }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">工事場所</td>
                      <td>{{ projectData.location }}</td>
                    </tr>
                  </tbody>
                </v-table>
              </v-col>
              <v-col cols="12" md="6">
                <v-table density="compact">
                  <tbody>
                    <tr>
                      <td class="font-weight-bold" style="width: 150px">工事期間</td>
                      <td>{{ projectData.period }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">請負金額</td>
                      <td>{{ formatCurrency(projectData.contractAmount) }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">工事責任者</td>
                      <td>{{ projectData.constructionManager }}</td>
                    </tr>
                    <tr>
                      <td class="font-weight-bold">元のステータス</td>
                      <td>
                        <v-chip
                          :color="projectData.originalStatus === 'APPROVED' ? 'success' : 'warning'"
                          size="small"
                        >
                          {{ projectData.originalStatus === 'APPROVED' ? '承認済' : '申請待ち' }}
                        </v-chip>
                      </td>
                    </tr>
                  </tbody>
                </v-table>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>

        <!-- Delete Request Info (v5.6) -->
        <v-card elevation="2" class="mb-4">
          <v-card-title class="bg-error text-white">
            <v-icon start>mdi-delete-alert</v-icon>
            削除申請情報
          </v-card-title>
          <v-card-text class="pa-4">
            <v-table density="compact">
              <tbody>
                <tr>
                  <td class="font-weight-bold" style="width: 150px">削除申請者</td>
                  <td>{{ projectData.deleteRequester }}</td>
                </tr>
                <tr>
                  <td class="font-weight-bold">申請日</td>
                  <td>{{ projectData.deleteRequestDate?.toLocaleDateString('ja-JP') }}</td>
                </tr>
                <tr>
                  <td class="font-weight-bold">削除理由</td>
                  <td>{{ projectData.deleteReason }}</td>
                </tr>
              </tbody>
            </v-table>
          </v-card-text>
        </v-card>

        <!-- Current Approval Stage (v5.6) -->
        <v-card elevation="2" class="mb-4">
          <v-card-title class="bg-grey-lighten-2">
            <v-icon start>mdi-account-check</v-icon>
            承認段階
          </v-card-title>
          <v-card-text class="pa-4">
            <v-chip color="warning" size="large" variant="flat">
              {{ currentApprovalStageLabel }}
            </v-chip>
            <v-alert type="info" variant="tonal" density="compact" class="mt-3">
              現在の承認段階: 保留中
            </v-alert>
          </v-card-text>
        </v-card>

        <!-- Previous Stage Decision (if Stage 2) (v5.6) -->
        <v-card
          v-if="
            projectData.deleteApprovalStage === 'DELETE_WAITING_STAGE2' &&
            projectData.previousStageDecision
          "
          elevation="2"
          class="mb-4"
        >
          <v-card-title class="bg-grey-lighten-2">
            <v-icon start>mdi-history</v-icon>
            第1段階の承認結果
          </v-card-title>
          <v-card-text class="pa-4">
            <v-table density="compact">
              <tbody>
                <tr>
                  <td class="font-weight-bold" style="width: 150px">承認者</td>
                  <td>{{ projectData.previousStageDecision.approverName }}</td>
                </tr>
                <tr>
                  <td class="font-weight-bold">役職</td>
                  <td>{{ projectData.previousStageDecision.position }}</td>
                </tr>
                <tr>
                  <td class="font-weight-bold">結果</td>
                  <td>
                    <v-chip color="success" size="small">承認</v-chip>
                  </td>
                </tr>
                <tr>
                  <td class="font-weight-bold">承認日時</td>
                  <td>{{ projectData.previousStageDecision.date?.toLocaleString('ja-JP') }}</td>
                </tr>
                <tr>
                  <td class="font-weight-bold">コメント</td>
                  <td>{{ projectData.previousStageDecision.comment || '-' }}</td>
                </tr>
              </tbody>
            </v-table>
          </v-card-text>
        </v-card>

        <!-- Comment Section (v5.7 - 署名 removed) -->
        <v-card elevation="2" class="mb-4">
          <v-card-title class="bg-grey-lighten-2">
            <v-icon start>mdi-comment-text</v-icon>
            【承認コメント】 (却下時は必須)
          </v-card-title>
          <v-card-text class="pa-4">
            <v-textarea
              v-model="actionData.comment"
              label="承認コメント (却下時は必須)"
              variant="outlined"
              rows="4"
              hint="承認: 任意 / 却下: 必須"
              counter
              maxlength="500"
            ></v-textarea>
          </v-card-text>
        </v-card>

        <!-- Action Buttons (v5.7 - 署名 removed) -->
        <v-card elevation="2" class="pa-4">
          <div class="d-flex justify-end gap-4">
            <v-btn
              color="black"
              variant="outlined"
              size="large"
              @click="handleRejectClick"
              :loading="isSaving"
              :disabled="!canReject"
              class="text-none"
            >
              <v-icon start>mdi-close-circle</v-icon>
              却下
            </v-btn>
            <v-btn
              color="black"
              variant="elevated"
              size="large"
              @click="handleApproveClick"
              :loading="isSaving"
              class="text-none"
            >
              <v-icon start>mdi-check-circle</v-icon>
              承認
            </v-btn>
          </div>
        </v-card>

        <!-- Confirmation Dialogs for Delete Approval -->
        <ConfirmationDialog
          v-model="showApproveDialog"
          action-name="承認"
          message="この工事を承認しますか？"
          ok-text="承認"
          cancel-text="キャンセル"
          @confirm="confirmApprove"
          @cancel="showApproveDialog = false"
        />

        <ConfirmationDialog
          v-model="showRejectDialog"
          action-name="却下"
          message="却下して工事責任者に差し戻しますか？"
          ok-text="却下"
          cancel-text="キャンセル"
          :dangerous="true"
          @confirm="confirmReject"
          @cancel="showRejectDialog = false"
        />
      </template>
    </div>

    <!-- Modals for RA Detail Cards -->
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
              { title: '作業内容', key: 'description' }
            ]"
            :items="[{ no: 1, name: '準備作業', description: '資材搬入・配置' }]"
            density="compact"
          ></v-data-table>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey" variant="text" @click="showWorkProcessModal = false">閉じる</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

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
            :items="[{ hazard: '高所作業', risk: '高', impact: '墜落・転落' }]"
            density="compact"
          ></v-data-table>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey" variant="text" @click="showHazardModal = false">閉じる</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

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
              { title: '責任者', key: 'responsible' }
            ]"
            :items="[{ measure: '安全帯着用の徹底', responsible: '現場監督' }]"
            density="compact"
          ></v-data-table>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey" variant="text" @click="showMitigationModal = false">閉じる</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="showAttachmentsModal" max-width="800px">
      <v-card>
        <v-card-title class="bg-grey-darken-2 text-white">
          <v-icon start>mdi-attachment</v-icon>
          添付ファイル詳細
        </v-card-title>
        <v-card-text class="pa-4">
          <p class="text-grey">添付ファイル一覧</p>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey" variant="text" @click="showAttachmentsModal = false">閉じる</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/approval/approve.scss';
</style>
