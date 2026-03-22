<template>
  <v-card class="mb-4">
    <!-- Zone A: State Toggle -->
    <v-card-title class="d-flex align-center py-2 px-4">
      <v-btn
        screen-definition-document-id="P-03-01"
        screen-component-id="toggle_state"
        variant="text"
        size="small"
        class="text-subtitle-1 font-weight-medium"
        @click="onToggleState"
      >
        <v-icon start>{{ currentState === 'mini' ? 'mdi-chevron-down' : 'mdi-chevron-up' }}</v-icon>
        検索条件
      </v-btn>
    </v-card-title>

    <v-card-text v-if="currentState !== 'mini'" class="pt-0">
      <!-- Zone B: Search Fields (Open state) -->

      <!-- Row 1: Org / People — #6 dept_code, #7 cm_id, #8 cpic_id -->
      <v-row dense>
        <v-col cols="12" md="4">
          <v-autocomplete
            screen-definition-document-id="P-03-01"
            screen-component-id="dept_code"
            v-model="deptCode"
            v-model:search="deptSearch"
            :items="deptSuggestions"
            item-title="dept_name"
            item-value="dept_code"
            label="部署"
            placeholder="すべて"
            density="compact"
            variant="outlined"
            hide-details
            clearable
            no-filter
            :no-data-text="'該当する部署がありません'"
            @keydown.enter="onSearch"
          />
        </v-col>
        <v-col cols="12" md="4">
          <v-autocomplete
            screen-definition-document-id="P-03-01"
            screen-component-id="cm_id"
            v-model="cmId"
            v-model:search="cmSearch"
            :items="cmSuggestions"
            item-title="full_name"
            item-value="user_id"
            label="工事責任者名"
            placeholder="すべて"
            density="compact"
            variant="outlined"
            hide-details
            clearable
            no-filter
            :no-data-text="'該当するユーザーがありません'"
          />
        </v-col>
        <v-col cols="12" md="4">
          <v-autocomplete
            screen-definition-document-id="P-03-01"
            screen-component-id="cpic_id"
            v-model="cpicId"
            v-model:search="cpicSearch"
            :items="cpicSuggestions"
            item-title="full_name"
            item-value="user_id"
            label="工事担当者"
            placeholder="すべて"
            density="compact"
            variant="outlined"
            hide-details
            clearable
            no-filter
            :no-data-text="'該当するユーザーがありません'"
          />
        </v-col>
      </v-row>

      <!-- Row 2: Project fields — #3 project_code, #4 project_name, #9 customer_name, #5 status -->
      <v-row dense class="mt-2">
        <v-col cols="12" md="3">
          <v-text-field
            screen-definition-document-id="P-03-01"
            screen-component-id="project_code"
            v-model="projectCode"
            label="工事コード"
            density="compact"
            variant="outlined"
            hide-details
            clearable
            @keydown.enter="onSearch"
          />
        </v-col>
        <v-col cols="12" md="3">
          <v-text-field
            screen-definition-document-id="P-03-01"
            screen-component-id="project_name"
            v-model="projectName"
            label="工事名称"
            density="compact"
            variant="outlined"
            hide-details
            clearable
            @keydown.enter="onSearch"
          />
        </v-col>
        <v-col cols="12" md="3">
          <v-text-field
            screen-definition-document-id="P-03-01"
            screen-component-id="customer_name"
            v-model="customerName"
            label="客先"
            placeholder="すべて"
            density="compact"
            variant="outlined"
            hide-details
            clearable
            @keydown.enter="onSearch"
          />
        </v-col>
        <v-col cols="12" md="3">
          <v-select
            screen-definition-document-id="P-03-01"
            screen-component-id="status"
            v-model="selectedStatuses"
            :items="statusOptions"
            item-title="label"
            item-value="value"
            label="ステータス"
            density="compact"
            variant="outlined"
            multiple
            chips
            closable-chips
            hide-details
          />
        </v-col>
      </v-row>

      <!-- Advanced toggle — #2 toggle_advanced -->
      <div class="mt-3">
        <v-btn
          screen-definition-document-id="P-03-01"
          screen-component-id="toggle_advanced"
          variant="text"
          size="small"
          class="text-body-2 px-0"
          @click="onToggleAdvanced"
        >
          <v-icon start>{{ isAdvancedOpen ? 'mdi-chevron-up' : 'mdi-chevron-down' }}</v-icon>
          詳細検索
        </v-btn>
      </div>

      <!-- State 3 (Advanced): Date range fields — #10–#13 -->
      <template v-if="isAdvancedOpen">
        <v-row dense class="mt-2">
          <v-col cols="12" md="3">
            <v-text-field
              screen-definition-document-id="P-03-01"
              screen-component-id="start_date_from"
              v-model="startDateFrom"
              label="工事開始日 FROM"
              type="date"
              density="compact"
              variant="outlined"
              hide-details
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-text-field
              screen-definition-document-id="P-03-01"
              screen-component-id="start_date_to"
              v-model="startDateTo"
              label="工事開始日 TO"
              type="date"
              density="compact"
              variant="outlined"
              hide-details
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-text-field
              screen-definition-document-id="P-03-01"
              screen-component-id="period_from"
              v-model="periodFrom"
              label="工事期間 FROM"
              type="date"
              density="compact"
              variant="outlined"
              hide-details
            />
          </v-col>
          <v-col cols="12" md="3">
            <v-text-field
              screen-definition-document-id="P-03-01"
              screen-component-id="period_to"
              v-model="periodTo"
              label="工事期間 TO"
              type="date"
              density="compact"
              variant="outlined"
              hide-details
            />
          </v-col>
        </v-row>
      </template>

      <!-- Zone C: Action Buttons -->
      <v-row dense class="mt-3">
        <v-col cols="12" class="d-flex align-center justify-end gap-2">
          <v-btn
            variant="text"
            color="primary"
            size="small"
            class="mr-auto"
            @click="onSaveCondition"
          >
            現在の条件を保存
          </v-btn>
          <v-btn
            screen-definition-document-id="P-03-01"
            screen-component-id="btn_clear"
            variant="outlined"
            @click="onClear"
          >
            クリア
          </v-btn>
          <v-btn
            screen-definition-document-id="P-03-01"
            screen-component-id="btn_search"
            color="primary"
            @click="onSearch"
          >
            <v-icon start>mdi-magnify</v-icon>
            検索
          </v-btn>
        </v-col>
      </v-row>
    </v-card-text>

    <!-- Mini state: collapsed single-row with inline search -->
    <v-card-text v-else class="pt-0">
      <v-row dense>
        <v-col cols="12" md="3">
          <v-text-field
            screen-definition-document-id="P-03-01"
            screen-component-id="project_code"
            v-model="projectCode"
            label="工事コード"
            density="compact"
            variant="outlined"
            hide-details
            clearable
            @keydown.enter="onSearch"
          />
        </v-col>
        <v-col cols="12" md="3">
          <v-text-field
            screen-definition-document-id="P-03-01"
            screen-component-id="project_name"
            v-model="projectName"
            label="工事名称"
            density="compact"
            variant="outlined"
            hide-details
            clearable
            @keydown.enter="onSearch"
          />
        </v-col>
        <v-col cols="12" md="3">
          <v-select
            screen-definition-document-id="P-03-01"
            screen-component-id="status"
            v-model="selectedStatuses"
            :items="statusOptions"
            item-title="label"
            item-value="value"
            label="ステータス"
            density="compact"
            variant="outlined"
            multiple
            chips
            closable-chips
            hide-details
          />
        </v-col>
        <v-col cols="12" md="3" class="d-flex align-center justify-end gap-2">
          <v-btn
            screen-definition-document-id="P-03-01"
            screen-component-id="btn_search"
            color="primary"
            @click="onSearch"
          >
            <v-icon start>mdi-magnify</v-icon>
            検索
          </v-btn>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
// ==================== P-03-01 — 工事検索パターン / Project Search (3-State) ====================
// Generated: 2026-03-21 | Figma node: 40000318:75842
// Parent screens: SC-03-01 (Project Search & List), SC-02-01 (Dashboard)
// Purpose: Reusable 3-state search filter component for project list screens.
//   Provides Mini (1-line quick filter), Open (multi-line default), and Advanced
//   (full panel + date range) search states with dept autocomplete.
//
// ==================== SDD Specification ====================
//
// Component: P-03-01 — 工事検索パターン / Project Search (3-State)
//
// Layout Zones (per Figma 40000232:36214):
//   Zone A — State Toggle: [∧ 検索条件] collapse/expand
//   Zone B — Search Fields (varies by state)
//     State 1 (Mini):  #3 project_code, #4 project_name, #5 status (1 row, inline search btn)
//     State 2 (Open):  Row 1: #6 dept_code, #7 cm_id, #8 cpic_id
//                      Row 2: #3 project_code, #4 project_name, #9 customer_name, #5 status
//                      Toggle: [▽ 詳細検索] / [△ 詳細検索]
//     State 3 (Advanced): Open + #10 start_date_from, #11 start_date_to, #12 period_from, #13 period_to
//   Zone C — Action Buttons: [現在の条件を保存] (extra, not in SDD), #14 btn_clear, #15 btn_search
//
// Elements:
//   #1 toggle_state (LinkButton), #2 toggle_advanced (LinkButton),
//   #3 project_code (Text, API: q), #4 project_name (Text),
//   #5 status (Dropdown multi, comma-separated),
//   #6 dept_code (Autocomplete, API-10-01), #7 cm_id (Autocomplete, API-10-02 CM),
//   #8 cpic_id (Autocomplete, API-10-02 CPIC), #9 customer_name (Text),
//   #10 start_date_from (DatePicker), #11 start_date_to (DatePicker),
//   #12 period_from (DatePicker, FE post-filter only), #13 period_to (DatePicker, FE post-filter only),
//   #14 btn_clear (Button), #15 btn_search (Button Primary)
//
// ACT Reference:
//   ACT-01: State Toggle (Mini ↔ Open) — expand/collapse, retain Mini values, clear Open-only on collapse
//   ACT-02: State Toggle (Open ↔ Advanced) — show/hide date range panel, clear #10–#13 on collapse
//   ACT-03: Dept Autocomplete (#6) — API-10-01 debounce 300ms, min 1 char, show dept_name
//   ACT-04: Person Autocomplete (#7, #8) — API-10-02 debounce 300ms, user_role=CM/CPIC
//   ACT-05: Search (#15) — emit search with non-empty params, FE post-filter for #12/#13
//   ACT-06: Clear (#14) — reset all fields to default, retain current state
//   ACT-07: Enter Key — trigger search on Enter in text fields
//
// RBAC:
//   status=DELETED visible to Admin only (Y.4.2.9). Hide for other roles.
//
// API Mapping:
//   #3 → q, #4 → project_name, #5 → status, #6 → dept_code,
//   #7 → cm_id, #8 → cpic_id, #9 → customer_name,
//   #10 → start_date_from, #11 → start_date_to
//   #12/#13 → FE post-filter only (no API param)
//
// ====================================================================================

import { ref } from 'vue'
import { useSearchPanelController } from '@/common/composables/useSearchPanelController' // P-03-01 domain logic

// ==================== Props & Emits ====================
// Props and emits preserved from existing placeholder (component contract)

const props = defineProps<{
  defaultState?: 'mini' | 'open'
  parentScreen?: string
  showDeletedStatus?: boolean
}>()

const emit = defineEmits<{
  search: [filters: Record<string, string>]
  clear: []
  saveCondition: [filters: Record<string, string>]
}>()

// ==================== Internal state ====================
// Component-local refs for managing internal UI state.
// Domain data comes via props from the parent screen.

// State management (Mini / Open / Advanced)
const currentState = ref<'mini' | 'open'>(props.defaultState ?? 'open')  // → screen-component-id="toggle_state"
const isAdvancedOpen = ref(false)                                        // → screen-component-id="toggle_advanced"

// Mini fields (#3–#5)
const projectCode = ref('')        // → screen-component-id="project_code"
const projectName = ref('')        // → screen-component-id="project_name"
const selectedStatuses = ref<string[]>([])  // → screen-component-id="status"

// Open fields (#6–#9)
const deptCode = ref('')           // → screen-component-id="dept_code"
const deptSearch = ref('')
const cmId = ref('')               // → screen-component-id="cm_id"
const cmSearch = ref('')
const cpicId = ref('')             // → screen-component-id="cpic_id"
const cpicSearch = ref('')
const customerName = ref('')       // → screen-component-id="customer_name"

// Autocomplete suggestions — wired to controller (API-10-01, API-10-02)
const { deptSuggestions, cmSuggestions, cpicSuggestions } = useSearchPanelController(
  deptSearch,
  cmSearch,
  cpicSearch
)

// Advanced fields (#10–#13)
const startDateFrom = ref('')      // → screen-component-id="start_date_from"
const startDateTo = ref('')        // → screen-component-id="start_date_to"
const periodFrom = ref('')         // → screen-component-id="period_from" (FE post-filter only)
const periodTo = ref('')           // → screen-component-id="period_to" (FE post-filter only)

// Status options per API Common v2.4 §9
const statusOptions = ref([
  { label: '一時保存中', value: 'DRAFT' },
  { label: '申請待ち中', value: 'AWAITING_SUBMISSION' },
  { label: '承認待ち中', value: 'SUBMITTED' },
  { label: '承認済', value: 'APPROVED' },
  { label: '削除申請中', value: 'DELETE_WAITING' },
  { label: '完了', value: 'COMPLETED' },
  ...(props.showDeletedStatus ? [{ label: '削除済', value: 'DELETED' }] : []),
])

// ==================== Action handlers ====================
// Format: screen-component-id | action description | ACT-XX reference

const onToggleState = () => {                                              // → toggle_state | toggle Mini ↔ Open | ACT-01
  if (currentState.value === 'mini') {
    currentState.value = 'open'
  } else {
    // Collapse to Mini — clear Open-only fields (#6–#9) and Advanced (#10–#13)
    deptCode.value = ''
    deptSearch.value = ''
    cmId.value = ''
    cmSearch.value = ''
    cpicId.value = ''
    cpicSearch.value = ''
    customerName.value = ''
    clearAdvancedFields()
    isAdvancedOpen.value = false
    currentState.value = 'mini'
  }
}

const onToggleAdvanced = () => {                                           // → toggle_advanced | toggle Open ↔ Advanced | ACT-02
  if (isAdvancedOpen.value) {
    clearAdvancedFields()
  }
  isAdvancedOpen.value = !isAdvancedOpen.value
}

const onSearch = () => {                                                   // → btn_search | emit search with non-empty filter params | ACT-05
  const filters: Record<string, string> = {}
  if (projectCode.value) filters.q = projectCode.value
  if (projectName.value) filters.project_name = projectName.value
  if (selectedStatuses.value.length > 0) filters.status = selectedStatuses.value.join(',')
  if (currentState.value !== 'mini') {
    if (deptCode.value) filters.dept_code = deptCode.value
    if (cmId.value) filters.cm_id = cmId.value
    if (cpicId.value) filters.cpic_id = cpicId.value
    if (customerName.value) filters.customer_name = customerName.value
    if (isAdvancedOpen.value) {
      if (startDateFrom.value) filters.start_date_from = startDateFrom.value
      if (startDateTo.value) filters.start_date_to = startDateTo.value
      // #12/#13 are FE post-filter only — included in filters for parent to handle
      if (periodFrom.value) filters._period_from = periodFrom.value
      if (periodTo.value) filters._period_to = periodTo.value
    }
  }
  emit('search', filters)
}

const onSaveCondition = () => {                                              // → save_condition | emit current filters for saving | (Figma extra — not in SDD)
  const filters: Record<string, string> = {}
  if (projectCode.value) filters.q = projectCode.value
  if (projectName.value) filters.project_name = projectName.value
  if (selectedStatuses.value.length > 0) filters.status = selectedStatuses.value.join(',')
  if (deptCode.value) filters.dept_code = deptCode.value
  if (cmId.value) filters.cm_id = cmId.value
  if (cpicId.value) filters.cpic_id = cpicId.value
  if (customerName.value) filters.customer_name = customerName.value
  if (startDateFrom.value) filters.start_date_from = startDateFrom.value
  if (startDateTo.value) filters.start_date_to = startDateTo.value
  if (periodFrom.value) filters._period_from = periodFrom.value
  if (periodTo.value) filters._period_to = periodTo.value
  emit('saveCondition', filters)
}

const onClear = () => {                                                    // → btn_clear | reset all fields to default, retain current state | ACT-06
  projectCode.value = ''
  projectName.value = ''
  selectedStatuses.value = []
  deptCode.value = ''
  deptSearch.value = ''
  cmId.value = ''
  cmSearch.value = ''
  cpicId.value = ''
  cpicSearch.value = ''
  customerName.value = ''
  clearAdvancedFields()
  emit('clear')
}

// ==================== UI Helpers ====================
// Pure display logic local to this component.

const clearAdvancedFields = () => {
  startDateFrom.value = ''
  startDateTo.value = ''
  periodFrom.value = ''
  periodTo.value = ''
}
</script>

<style scoped lang="scss">
// TODO: Add styles or reference external SCSS
// @use '@/assets/project/search-panel.scss';
</style>
