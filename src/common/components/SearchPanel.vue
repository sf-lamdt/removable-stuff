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
            @update:search="onDeptSearch"
            @keydown.enter="onSearch"
          />
        </v-col>
        <v-col cols="12" md="4">
          <v-autocomplete
            screen-definition-document-id="P-03-01"
            screen-component-id="cm_id"
            v-model="cmId"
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
            @update:search="onCmSearch"
          />
        </v-col>
        <v-col cols="12" md="4">
          <v-autocomplete
            screen-definition-document-id="P-03-01"
            screen-component-id="cpic_id"
            v-model="cpicId"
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
            @update:search="onCpicSearch"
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
// Generated: 2026-03-21 | Wired: 2026-03-21
// Parent screens: SC-03-01 (Project Search & List), SC-02-01 (Dashboard)
// Controller: useSearchPanelController (composable — per-instance, not Pinia store)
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

import { useSearchPanelController } from '@/common/composables/useSearchPanelController'

// ==================== Props & Emits ====================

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

// ==================== Controller ====================
// Composable owns all domain state + handlers. Direct destructuring of refs
// from composables maintains reactivity (storeToRefs is Pinia-only).

const {
  // 1. Domain state
  currentState,
  isAdvancedOpen,
  projectCode,
  projectName,
  selectedStatuses,
  deptCode,
  cmId,
  cpicId,
  customerName,
  startDateFrom,
  startDateTo,
  periodFrom,
  periodTo,
  statusOptions,
  deptSuggestions,
  cmSuggestions,
  cpicSuggestions,

  // 2. Domain handlers
  onToggleState,
  onToggleAdvanced,
  onSearch,
  onClear,
  onSaveCondition,
  onDeptSearch,
  onCmSearch,
  onCpicSearch,
} = useSearchPanelController(props, emit)
</script>

<style scoped lang="scss">
// TODO: Add styles or reference external SCSS
// @use '@/assets/project/search-panel.scss';
</style>
