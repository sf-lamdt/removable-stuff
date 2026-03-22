<template>
  <v-dialog
    :model-value="visible"
    max-width="972"
    @update:model-value="(val: boolean) => { if (!val) onCloseX() }"
  >
    <v-card class="project-overview-modal">
      <!-- Header -->
      <v-card-title class="d-flex justify-space-between align-center modal-header">
        <span class="modal-title">工事概要</span>
        <v-btn
          screen-definition-document-id="DL-03-01"
          screen-component-id="btn_close_x"
          icon="mdi-close"
          variant="text"
          size="small"
          @click="onCloseX"
        />
      </v-card-title>

      <!-- Content -->
      <v-card-text class="pa-6">
        <!-- Loading state -->
        <div v-if="isLoading" class="d-flex justify-center align-center pa-12">
          <v-progress-circular indeterminate color="primary" />
        </div>

        <template v-else>
          <!-- Two-column layout: 基本情報 + 連絡先情報/RA情報 -->
          <v-row no-gutters>
            <!-- Left Column: 基本情報 -->
            <v-col cols="6" class="left-column">
              <div class="section-header">基本情報</div>

              <table class="info-table">
                <tbody>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="project_code"
                  >
                    <th>工事コード</th>
                    <td>{{ projectCode }}</td>
                  </tr>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="project_name"
                  >
                    <th>工事名称</th>
                    <td>{{ projectName }}</td>
                  </tr>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="customer_name"
                  >
                    <th>客先</th>
                    <td>{{ customerName }}</td>
                  </tr>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="work_location_factory"
                  >
                    <th>工場名</th>
                    <td>{{ workLocationFactory }}</td>
                  </tr>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="cm_name"
                  >
                    <th>工事責任者</th>
                    <td>{{ cmName }}</td>
                  </tr>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="cpic_name"
                  >
                    <th>工事担当者</th>
                    <td>{{ cpicName }}</td>
                  </tr>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="construction_company_name"
                  >
                    <th>仕入先メーカー名</th>
                    <td>{{ constructionCompanyName }}</td>
                  </tr>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="project_period"
                  >
                    <th>工事期間</th>
                    <td>{{ formatProjectPeriod(projectStartDate, projectEndDate) }}</td>
                  </tr>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="contract_amount"
                  >
                    <th>請負金額</th>
                    <td>{{ formatCurrency(contractAmount) }}</td>
                  </tr>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="status_display"
                  >
                    <th>ステータス</th>
                    <td>
                      <v-chip
                        :color="getStatusColor(status)"
                        size="small"
                        variant="outlined"
                      >
                        {{ statusDisplay }}
                      </v-chip>
                    </td>
                  </tr>
                </tbody>
              </table>
            </v-col>

            <!-- Right Column: 連絡先情報 + RA情報 -->
            <v-col cols="6" class="right-column">
              <!-- 連絡先情報 -->
              <div class="section-header">連絡先情報</div>

              <table class="info-table">
                <tbody>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="cm_mobile"
                  >
                    <th>作業責任者電話番号</th>
                    <td>{{ cmMobile }}</td>
                  </tr>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="client_contact_name"
                  >
                    <th>客先担当者名</th>
                    <td>{{ clientContactName }}</td>
                  </tr>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="client_contact_tel"
                  >
                    <th>客先電話番号</th>
                    <td>{{ clientContactTel }}</td>
                  </tr>
                </tbody>
              </table>

              <!-- RA情報 -->
              <div class="section-header mt-4">RA情報</div>

              <table class="info-table">
                <tbody>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="ra_mode"
                  >
                    <th>RA方式</th>
                    <td>{{ raMode }}</td>
                  </tr>
                  <tr
                    screen-definition-document-id="DL-03-01"
                    screen-component-id="ra_meeting_status_display"
                  >
                    <th>RAミーティング実施</th>
                    <td>
                      {{ raMeetingStatusDisplay }}
                      <span
                        v-if="raMeetingStatusDisplay === '未実施'"
                        class="dot-status dot-status--red"
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </v-col>
          </v-row>

          <!-- Version History -->
          <div
            v-if="versionHistory && versionHistory.length > 0"
            screen-definition-document-id="DL-03-01"
            screen-component-id="version_history"
            class="version-history-section mt-4"
          >
            <table class="info-table info-table--full-width">
              <tbody>
                <tr
                  v-for="version in versionHistory"
                  :key="version.versionId"
                >
                  <th class="version-history-label">バージョン履歴</th>
                  <td>
                    <span class="font-weight-bold">v{{ version.versionNumber }}</span>
                    ({{ version.statusDisplay }})
                  </td>
                  <td>{{ version.approvedAt }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
      </v-card-text>

      <!-- Footer -->
      <v-card-actions class="justify-end px-4 py-3 modal-footer">
        <v-btn
          v-if="store.isCopyVisible()"
          screen-definition-document-id="DL-03-01"
          screen-component-id="btn_copy"
          variant="outlined"
          prepend-icon="mdi-content-copy"
          @click="onCopy"
        >
          複製
        </v-btn>
        <v-btn
          screen-definition-document-id="DL-03-01"
          screen-component-id="btn_detail"
          color="primary"
          @click="onDetail"
        >
          詳細を見る
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
// ==================== DL-03-01 — 工事概要モーダル / Project Overview Modal ====================
// Generated: 2026-03-21 | Wired: 2026-03-21 | Figma node: 40000232:37386
// Parent screens: SC-02-01 (Dashboard), SC-03-01 (Project List)
// Controller: useProjectOverviewController (dl-03-01-controller)
// Purpose: Quick overview popup displayed when clicking a project row.
//          Shows basic info, contacts, RA info, version history (latest 3),
//          and provides [複製] and [詳細を見る] actions.
//
// ==================== SDD Specification ====================
//
// Component: DL-03-01 — 工事概要モーダル / Project Overview Modal
// Trigger: Click project row in SC-02-01 or SC-03-01
// Size: Large modal (P-08-02). Overlay click / Escape close inherited.
//
// Elements:
//   Left column (基本情報):
//     #1 project_code (Text), #2 project_name (Text), #3 customer_name (Text),
//     #4 work_location_factory (Text), #5 cm_name (Text), #6 cpic_name (Text),
//     #7 construction_company_name (Text), #8 project_period (Text),
//     #9 contract_amount (Text), #10 status_display (Badge)
//   Right column (連絡先情報 + RA情報):
//     #11 cm_mobile (Text), #12 client_contact_name (Text),
//     #13 client_contact_tel (Text), #14 ra_mode (Text),
//     #15 ra_meeting_status_display (Text)
//   Version history:
//     #16 version_history (List, latest 3)
//   Actions:
//     #17 btn_close_x (IconButton), #18 btn_copy (Button),
//     #19 btn_detail (Button, Primary)
//
// ACT Reference:
//   ACT-01: Dialog Open — API-03-04 GET /projects/{id}/overview → populate fields #1–#16
//     01: Click row → open modal with loading spinner, call API-03-04
//     02: 200 → populate all fields
//     03: 401 → close modal, redirect SC-01-01
//     04: 404 → close modal, error toast
//     05: 500 → close modal, error toast
//     06: 200 + version_history=[] → hide version history or show "バージョン履歴なし"
//   ACT-02: View Detail (#19) — close modal, navigate to SC-03-08 with project_id
//   ACT-03: Copy Project (#18) — show confirmation popover, call API-03-06 POST
//     01: can_copy=true + Role∈{CPIC,CM,Approver,Admin} → confirmation popover
//     02: Confirm → API-03-06 POST → navigate to SC-03-02 with new_project_id
//     03: can_copy=false → #18 not rendered
//     04: Role∈{SO,GA} → #18 not rendered
//     06-08: Error responses → error toast
//     09: Cancel → close confirmation, no API call
//   ACT-04: Close Modal (#17) — close modal, no side effect
//     01: Click × → close
//     02: Overlay click / Escape → close (P-08-02)
//
// RBAC:
//   btn_copy (#18): visible only when can_copy=true AND Role∈{CPIC,CM,Approver,Admin}
//   btn_detail (#19): always visible
//   btn_close_x (#17): always visible
//
// API Mapping:
//   ACT-01 → API-03-04 GET /projects/{id}/overview
//   ACT-03 → API-03-06 POST /projects/{project_id}/copy
//
// ====================================================================================

import { watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useStoreCleanup } from '@/common/composables/useStoreCleanup'
import { useProjectOverviewController } from '@/modules/project/overview/controller/controller' // DL-03-01 controller

// ==================== Props & Emits ====================
// Preserved from placeholder — defines the component's contract

const props = defineProps<{
  projectId?: string
  visible?: boolean
}>()

const emit = defineEmits<{
  close: []
  copy: [projectId: string]
  detail: [projectId: string]
}>()

// ==================== Store ====================
const store = useProjectOverviewController()
useStoreCleanup(store)

// ==================== Domain state (from store) ====================
const {
  isLoading,
  projectCode,                   // → screen-component-id="project_code"
  projectName,                   // → screen-component-id="project_name"
  customerName,                  // → screen-component-id="customer_name"
  workLocationFactory,           // → screen-component-id="work_location_factory"
  cmName,                        // → screen-component-id="cm_name"
  cpicName,                      // → screen-component-id="cpic_name"
  constructionCompanyName,       // → screen-component-id="construction_company_name"
  projectStartDate,              // → screen-component-id="project_period" (part 1)
  projectEndDate,                // → screen-component-id="project_period" (part 2)
  contractAmount,                // → screen-component-id="contract_amount"
  status,                        // → screen-component-id="status_display" (raw value)
  statusDisplay,                 // → screen-component-id="status_display" (display label)
  cmMobile,                      // → screen-component-id="cm_mobile"
  clientContactName,             // → screen-component-id="client_contact_name"
  clientContactTel,              // → screen-component-id="client_contact_tel"
  raMode,                        // → screen-component-id="ra_mode"
  raMeetingStatusDisplay,        // → screen-component-id="ra_meeting_status_display"
  versionHistory,                // → screen-component-id="version_history"
  errorMessage,                  // → API error message for parent screen consumption
} = storeToRefs(store)

// ==================== Lifecycle — fetch on open ====================
// ACT-01: When dialog becomes visible, fetch overview data.
// On fetch failure (401/404/500), auto-close the modal.

watch(
  () => props.visible,
  async (newVisible) => {
    if (newVisible && props.projectId) {
      const success = await store.fetchOverview(props.projectId)
      if (!success) {
        // ACT-01-03/04/05: API error → close modal
        emit('close')
      }
    }
  },
  { immediate: true }
)

// ==================== Action handlers (@event) ====================
// Format: screen-component-id | action description | ACT-XX reference

const onCloseX = () => {                                                   // → btn_close_x | close modal, return to parent screen | ACT-04-01
  emit('close')
}

const onCopy = async () => {                                               // → btn_copy | confirmation + API-03-06 POST copy | ACT-03-01
  if (!props.projectId) return
  // TODO: show confirmation popover "この工事を複製しますか？" before calling store
  // For now, directly delegate to store (ACT-03-02)
  const success = await store.copyProject(props.projectId)
  if (success) {
    emit('close')
  }
}

const onDetail = () => {                                                   // → btn_detail | close modal, navigate to SC-03-08 (Project Detail) | ACT-02-01
  if (!props.projectId) return
  emit('close')
  store.viewDetail(props.projectId)
}

// ==================== UI Helpers ====================
// Pure display logic local to this component.

const formatProjectPeriod = (startDate: string | null, endDate: string | null): string => {
  // → screen-component-id="project_period" | helper: format as "YYYY-MM-DD ～ YYYY-MM-DD"
  if (!startDate && !endDate) return '-'
  return `${startDate || '-'} ～ ${endDate || '-'}`
}

const formatCurrency = (amount: number | null): string => {
  // → screen-component-id="contract_amount" | helper: format as ¥{comma-separated}
  if (amount === null || amount === undefined) return '-'
  return `¥${amount.toLocaleString()}`
}

const getStatusColor = (status: string): string => {
  // → screen-component-id="status_display" | helper: map status to badge color per API Common §9
  const statusColorMap: Record<string, string> = {
    DRAFT: 'grey',
    AWAITING_SUBMISSION: 'orange',
    SUBMITTED: 'info',
    APPROVED: 'success',
    REJECTED: 'error',
    COMPLETED: 'primary',
    DELETE_WAITING: 'warning',
    DELETED: 'grey-darken-2',
  }
  return statusColorMap[status] || 'default'
}
</script>

<style scoped lang="scss">
.project-overview-modal {
  border-radius: 2px;
}

.modal-header {
  background-color: #fafafb;
  border-bottom: 1px solid #f0f0f0;
  padding: 16px 24px;
}

.modal-title {
  font-size: 15px;
  font-weight: bold;
  color: rgba(0, 0, 0, 0.85);
}

.modal-footer {
  border-top: 1px solid #f0f0f0;
}

.section-header {
  font-size: 18px;
  font-weight: bold;
  color: #6a7581;
  padding: 12px 16px;
  border-bottom: 1px solid #d8dbdf;
  background-color: #fff;
}

.info-table {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #d8dbdf;

  th,
  td {
    height: 48px;
    padding: 12px 16px;
    font-size: 15px;
    color: #333;
    border-bottom: 1px solid #d8dbdf;
    vertical-align: middle;
    line-height: 1.6;
  }

  th {
    background-color: #f9fafa;
    font-weight: bold;
    width: 183px;
    white-space: nowrap;
  }

  td {
    background-color: #fff;
  }
}

.info-table--full-width {
  border: 1px solid #d8dbdf;
}

.left-column {
  border-right: 1px solid #d8dbdf;
}

.version-history-label {
  width: 183px;
}

.version-history-section {
  border-top: 1px solid #d8dbdf;
}

.dot-status {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-left: 4px;
  vertical-align: middle;

  &--red {
    background-color: #e7302c;
  }
}
</style>
