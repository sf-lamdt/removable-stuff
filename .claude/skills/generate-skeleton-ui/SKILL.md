---
name: generate-skeleton-ui
description: >
  Generate skeleton Vue 3 + Vuetify components from an annotated Figma screen.
  Reads annotations (from /annotate-figma) on Figma nodes, filters by the target SDD ID,
  and generates a Vue file with every annotated UI element tagged with
  screen-definition-document-id and screen-component-id attributes.
  Delegated SDD references (SDD-inside-SDD) become placeholder components.
  Input: Figma URL and SDD screen code (e.g., SC-03-01).
---

# Generate Skeleton UI

Read annotations from an **already-annotated** Figma screen and generate a skeleton Vue 3 + Vuetify component file where **every annotated** UI element carries two traceability attributes: `screen-definition-document-id` and `screen-component-id`. **Be fast** — fetch, parse, generate.

## Prerequisites

- **figma-ai-bridge plugin** running in Figma and connected
- **mjdk MCP server** available (provides `get_screen_text`)
- The Figma screen **must already be annotated** using the `/annotate-figma` skill. This skill reads those annotations — it does NOT create them.

## Inputs

The user provides:
1. **Figma URL** — a Figma link to the annotated screen
2. **SDD screen code** — e.g., `SC-03-01` (the primary SDD this screen implements)

## Annotation Format Reference

Annotations were created by `/annotate-figma` and follow this format:

- **Direct element:** `{SDD-ID} {element_id}` — e.g., `SC-03-01 btn_search`
- **Delegated container:** `{Parent-SDD} {Child-SDD} [parent_id -> child_id; ...]` — e.g., `SC-03-01 P-03-01 [btn_search -> btn_search; ...]`
- **Child of delegated pattern:** `{Child-SDD} {child_element_id}` — e.g., `P-03-01 btn_search`
- **No SDD match:** `NO_ASSOCIATED_SDD_FOUND`

## The Two Custom Attributes

Every annotated element in the generated Vue template receives **two separate HTML attributes**:

| Attribute | Source | Example |
|-----------|--------|---------|
| `screen-definition-document-id` | The SDD ID from the annotation (first token) | `SC-03-01`, `P-03-01`, `DL-03-03` |
| `screen-component-id` | The element ID from the annotation (second token) | `btn_create`, `page_title`, `col_status` |

These values come **directly** from the Figma annotation text. No transformation, no prefixing, no fabrication.

**Example annotation → attributes:**

| Annotation text | `screen-definition-document-id` | `screen-component-id` |
|-----------------|--------------------------------|----------------------|
| `SC-03-01 page_title` | `SC-03-01` | `page_title` |
| `SC-03-01 btn_create` | `SC-03-01` | `btn_create` |
| `P-03-01 project_code` | `P-03-01` | `project_code` |
| `P-03-01 btn_search` | `P-03-01` | `btn_search` |
| `SC-03-01 col_project_code` | `SC-03-01` | `col_project_code` |

**Elements without a Figma annotation do NOT get these attributes.** Only annotated elements are tagged. Structural wrappers (containers, zones, divs) that have no annotation remain untagged.

## Registries

### PatternRegistry — delegated SDD → Vue component mapping

The PatternRegistry maps each **delegated SDD pattern** (identified from annotations like `SC-03-01 P-03-01 [...]`) to a Vue component. This replaces ad-hoc placeholder generation with a structured registry.

**Key rules:**
- Component names do **NOT** include the SDD ID prefix — use descriptive names derived from the SDD's purpose (e.g., `SearchPanel` not `P0301SearchPanel`)
- Each pattern entry captures the SDD ID, component name, file path, element mappings, props, and emits

```typescript
/**
 * PatternRegistry — maps delegated SDD IDs to their Vue component metadata.
 * Generated per screen based on annotations and SDD content.
 */
export const PATTERN_REGISTRY: Record<string, PatternSpec> = {
  'P-03-01': {
    sddId: 'P-03-01',
    sddName: '工事検索パターン / Project Search (3-State)',
    componentName: 'SearchPanel',
    fileName: 'SearchPanel.vue',
    props: [
      { name: 'defaultState',  type: "'mini' | 'open'", default: "'open'" },
      { name: 'parentScreen',  type: 'string',          default: undefined },
    ],
    emits: [
      { name: 'search', payload: 'Record<string, string>' },
      { name: 'clear',  payload: undefined },
    ],
    elementMappings: {
      project_code: 'project_code',
      project_name: 'project_name',
      status: 'status',
      btn_search: 'btn_search',
    },
  },
  'P-08-06': {
    sddId: 'P-08-06',
    sddName: 'データテーブル / Data Table',
    componentName: 'DataTablePagination',
    fileName: 'DataTablePagination.vue',
    props: [
      { name: 'total',           type: 'number',   default: '0' },
      { name: 'page',            type: 'number',   default: '1' },
      { name: 'pageSize',        type: 'number',   default: '25' },
      { name: 'pageSizeOptions', type: 'number[]', default: '[10, 25, 50, 100]' },
    ],
    emits: [
      { name: 'update:page',     payload: 'number' },
      { name: 'update:page-size', payload: 'number' },
    ],
    elementMappings: {},
  },
  'DL-03-01': {
    sddId: 'DL-03-01',
    sddName: '工事概要モーダル / Project Overview Modal',
    componentName: 'ProjectOverviewModal',
    fileName: 'ProjectOverviewModal.vue',
    props: [
      { name: 'projectId', type: 'string',  default: undefined },
      { name: 'visible',   type: 'boolean', default: 'false' },
    ],
    emits: [
      { name: 'close',  payload: undefined },
      { name: 'copy',   payload: 'string' },
      { name: 'detail', payload: 'string' },
    ],
    elementMappings: {},
  },
  'DL-03-03': {
    sddId: 'DL-03-03',
    sddName: '削除確認 / Delete Confirm (Hard Delete)',
    componentName: 'DeleteConfirmDialog',
    fileName: 'DeleteConfirmDialog.vue',
    props: [
      { name: 'visible',     type: 'boolean', default: 'false' },
      { name: 'projectCode', type: 'string',  default: undefined },
      { name: 'projectName', type: 'string',  default: undefined },
      { name: 'projectId',   type: 'string',  default: undefined },
    ],
    emits: [
      { name: 'confirm', payload: 'string' },
      { name: 'cancel',  payload: undefined },
    ],
    elementMappings: {},
  },
}

interface PatternProp {
  name: string           // Vue prop name (camelCase)
  type: string           // TypeScript type
  default?: string       // default value expression, or undefined if required
}

interface PatternEmit {
  name: string           // event name
  payload?: string       // TypeScript type of payload, or undefined for void
}

interface PatternSpec {
  sddId: string          // SDD identifier (e.g., 'P-03-01')
  sddName: string        // Human-readable name from SDD
  componentName: string  // Vue component name — NO SDD ID prefix
  fileName: string       // File name in src/common/components/{module}/ directory
  props: PatternProp[]   // Props derived from child SDD interface
  emits: PatternEmit[]   // Events emitted by this component
  elementMappings: Record<string, string>  // parent_id -> child_id from annotation
}
```

## Workflow

### 1. Extract the Figma node ID

Parse the Figma URL to extract the `node-id` query parameter (URL-decode `%3A` → `:`). If no URL is given, use `get_selection`.

### 2. Fetch data — in parallel

Run all three simultaneously:

**a) Fetch all annotations from the screen:**

Use `get_annotations` MCP tool:
- `nodeId`: the screen node ID

This returns all annotations on the screen and its children.

**b) Export the Figma screen as an image:**

Use `export_node_as_image` MCP tool:
- `nodeId`: the screen node ID
- `format`: `PNG`
- `scale`: `2`

**c) Fetch the SDD document:**

Use `get_screen_text` mjdk MCP tool:
- `id`: the screen code (e.g., `SC-03-01`)

**After** receiving the primary SDD, scan for referenced SDD IDs (`SC-XX-YY`, `P-XX-YY`, `DL-XX-YY`). Fetch each referenced SDD in parallel using `get_screen_text`.

**d) Scan the Figma design tree:**

Use `scan_nodes_by_types` MCP tool:
- `nodeId`: the screen node ID
- `types`: `["INSTANCE", "COMPONENT", "FRAME"]`

And `scan_text_nodes`:
- `nodeId`: the screen node ID

### 3. Filter annotations — only the target SDD

From the annotations collected in step 2a, keep **only** annotations that:

1. **Start with the input SDD ID** — e.g., if input is `SC-03-01`, keep annotations like:
   - `SC-03-01 btn_search` (direct element)
   - `SC-03-01 P-03-01 [...]` (delegated container)

2. **Are children of a delegated container** whose parent is the input SDD — e.g., if `SC-03-01 P-03-01 [...]` exists, also include `P-03-01 btn_search`, `P-03-01 project_code_input`, etc.

**Discard:**
- `NO_ASSOCIATED_SDD_FOUND` annotations
- Annotations belonging to other SDD IDs not referenced by the input SDD

### 4. Parse SDD into element specs

From the SDD text(s), extract each UI element's specification:

| Field | Description |
|-------|-------------|
| **id** | Element ID (e.g., `btn_search`, `col_status`) |
| **label** | Display label (e.g., `検索`, `ステータス`) |
| **type** | Control type: `TextInput`, `Button`, `Dropdown`, `Column`, `Label`, `Checkbox`, `DatePicker`, `RadioGroup`, `Link`, `Table`, `Pagination`, etc. |
| **section** | SDD zone/section (e.g., `Zone B — Search Area`) |
| **validation** | Validation rules if any |
| **behavior** | Interactive behavior |
| **states** | Relevant states |
| **format** | Display format if specified |

### 5. Build the PatternRegistry

Using the parsed SDD elements and filtered annotations, construct the PatternRegistry:

#### 5a. Build the PatternRegistry

For each **delegated container** annotation (`{Parent-SDD} {Child-SDD} [...]`):
1. Parse the element mappings from the annotation bracket syntax
2. Read the child SDD to extract its name, purpose, component specs, and behavior
3. Derive a **descriptive component name** from the child SDD's purpose — **without** the SDD ID prefix:
   - `P-03-01` (工事検索パターン) → `SearchPanel`
   - `P-08-06` (データテーブル) → `DataTablePagination`
   - `DL-03-01` (工事概要モーダル) → `ProjectOverviewModal`
   - `DL-03-03` (削除確認) → `DeleteConfirmDialog`
4. Define props from the child SDD's component interface
5. Define emits from the child SDD's event specifications

#### 5c. Identify zones/sections from the SDD

Typical zones:
- **Zone A** — Page Header (title, action buttons)
- **Zone B** — Search/Filter Panel
- **Zone C** — Result Summary Bar
- **Zone D** — Data Table
- **Zone E** — Pagination
- **Zone F** — Dialogs (generated as separate components)

### 6. Generate the skeleton Vue file

Generate a **single Vue file** following the project's architecture conventions.

#### File location

`src/modules/{module}/{feature}/{verb}/view/{Feature}View.vue`

The module/feature/verb should be inferred from the SDD screen code and content. If unclear, ask the user.

#### Two-attribute ID system: annotation-only IDs

**Only annotated elements get ID attributes.** Each annotated element receives exactly two attributes:
- `screen-definition-document-id` — the SDD ID (first token of the annotation)
- `screen-component-id` — the element ID (second token of the annotation)

**No fabricated IDs.** If an element does not have a Figma annotation, it does NOT get these attributes. Structural wrappers, containers, and zone divs that are not annotated remain plain HTML without ID attributes.

#### Template rules

Use the **PatternRegistry** to render delegated components by their descriptive name (no SDD prefix):

```vue
<template>
  <div class="page-container">
    <!-- Zone A: Page Header -->
    <div class="page-header">
      <h1
        screen-definition-document-id="SC-03-01"
        screen-component-id="page_title"
      >{{ pageTitle }}</h1>
      <v-btn
        screen-definition-document-id="SC-03-01"
        screen-component-id="btn_create"
        color="primary"
        @click="onCreate"
      >
        <v-icon left>mdi-plus</v-icon>
        新規作成
      </v-btn>
    </div>

    <!-- Zone B: Search Panel — delegated to P-03-01 -->
    <!-- TODO: Implement P-03-01 search panel component -->
    <SearchPanel
      :default-state="searchDefaultState"
      :parent-screen="parentScreen"
      @search="onSearch"
      @clear="onClear"
    />

    <!-- Zone C: Result Summary -->
    <div class="result-summary">
      <span
        screen-definition-document-id="SC-03-01"
        screen-component-id="result_count"
      >検索結果: {{ totalCount }}件</span>
    </div>

    <!-- Zone D: Data Table -->
    <v-data-table
      :headers="TABLE_HEADERS"
      :items="items"
      :loading="isLoading"
      hide-default-footer
      @click:row="onRowClick"
    >
      <template #item.project_code="{ item }">
        <a
          screen-definition-document-id="SC-03-01"
          screen-component-id="col_project_code"
          @click.stop="onRowClick(item)"
        >
          {{ item.project_code }}
        </a>
      </template>
      <template #item.status_display="{ item }">
        <v-chip
          screen-definition-document-id="SC-03-01"
          screen-component-id="col_status"
          :color="getStatusColor(item.status)"
        >
          {{ item.status_display }}
        </v-chip>
      </template>
      <template #item.actions="{ item }">
        <div
          screen-definition-document-id="SC-03-01"
          screen-component-id="col_actions"
          class="action-column"
        >
          <v-btn variant="text" size="small" @click="onEdit(item)">
            編集
          </v-btn>
          <v-btn variant="text" size="small" color="error" @click="onDelete(item)">
            削除
          </v-btn>
        </div>
      </template>
    </v-data-table>

    <!-- Zone E: Pagination — delegated to P-08-06 -->
    <!-- TODO: Implement P-08-06 pagination component -->
    <DataTablePagination
      :total="totalCount"
      :page="currentPage"
      :page-size="pageSize"
      :page-size-options="PAGE_SIZE_OPTIONS"
      @update:page="onPageChange"
      @update:page-size="onPageSizeChange"
    />
  </div>
</template>
```

#### Script rules — mandatory section format

The `<script setup>` block MUST follow this exact section order. **Domain state and UI state are completely separate sections — never intertwined.**

1. **SC name** — file header comment with SDD identity + SDD specification block (purpose, zones, component specs, ACT reference, RBAC, API mapping)
2. **Imports** — component imports use descriptive names from PatternRegistry (no SDD prefix). Each import MUST have a comment showing the SDD ID it implements
3. **Domain state (from store)** — all business data in a **single flat section** (NO 1-way/2-way split). Includes: API response data, pagination state, search state, table constants. These are placeholder `ref()`s that will be replaced by `storeToRefs(useXxxStore())` when wiring to Pinia. Include a TODO comment showing the storeToRefs wiring pattern
4. **UI state (view-only)** — purely presentational refs: modal/dialog visibility, selected item for dialogs. Zero business logic. These are **never** provided by the store — they live only in the view
5. **Action handlers** — event handlers (bound via `@event`). Each handler MUST have a comment in the format: `screen-component-id | action description | ACT-XX reference`. Handlers that touch **only UI state** (modal open/close) are implemented inline. Handlers that involve **domain logic** (API calls, navigation, RBAC) delegate to the store/controller via `/* TODO: controller */`
6. **UI Helpers** — pure display functions (color mapping, date formatting). No domain knowledge

```vue
<script setup lang="ts">
// ==================== SC-03-01 — 工事一覧 / Project Search & List ====================
// Generated: {date} | Figma node: {node_id}
// Route: /projects
// TODO: Wire to store (useProjectListStore)
//
// ==================== SDD Specification ====================
//
// Screen: SC-03-01 — 工事一覧 / Project Search & List
// Purpose: {purpose from SDD}
//
// Layout Zones:
//   Zone A — Page Header: 工事一覧 + [＋ 新規作成]
//   Zone B — Search Filter: P-03-01 (3-State Search)
//   Zone C — Result Header: 検索結果: XX件 + [Excel出力]
//   Zone D — Data Table: P-08-06 (sortable, paginated)
//   Zone E — Pagination
//
// ACT Reference:
//   ACT-01: Page Load — {description}
//   ACT-04: Search — {description}
//   ... (all ACTs from SDD)
//
// RBAC:
//   {visibility rules from SDD}
//
// API Mapping:
//   {action → API mapping from SDD}
//
// ====================================================================================

import { ref, computed } from 'vue'

// Pattern components — from common folder (shared across multiple screens)
import SearchPanel from '@/common/components/{module}/SearchPanel.vue'              // P-03-01 — 工事検索パターン
import DataTablePagination from '@/common/components/{module}/DataTablePagination.vue'  // P-08-06 — データテーブル
import ProjectOverviewModal from '@/common/components/{module}/ProjectOverviewModal.vue' // DL-03-01 — 工事概要モーダル
import DeleteConfirmDialog from '@/common/components/{module}/DeleteConfirmDialog.vue'   // DL-03-03 — 削除確認

// ==================== Domain state (from store) ====================
// TODO: Replace these placeholder refs with storeToRefs(useProjectListStore())
// Example:
//   const store = useProjectListStore()
//   const { pageTitle, isLoading, items, totalCount, currentPage, pageSize, ... } = storeToRefs(store)

const pageTitle = ref('{screen title from SDD}')   // → screen-component-id="page_title"
const isLoading = ref(false)
const items = ref<any[]>([])
const totalCount = ref(0)                          // → screen-component-id="result_count"
const searchDefaultState = ref<'mini' | 'open'>('open')
const parentScreen = ref('SC-03-01')
const currentPage = ref(1)                         // → P-08-06 pagination
const pageSize = ref(25)                           // → P-08-06 page_size
const totalPages = computed(() => Math.ceil(totalCount.value / pageSize.value))

// Table headers (from SDD Zone D columns)
const TABLE_HEADERS = [
  { title: '{column_label}', key: '{column_key}', sortable: true },
  // ... one entry per col_* element in SDD
]

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100]

// ==================== UI state (view-only) ====================
// Purely presentational — modal/dialog visibility and selected items for UI interaction.
// These refs are NOT provided by the store. They live only in the view.

const selectedProjectId = ref('')
const isOverviewModalVisible = ref(false)
const isDeleteDialogVisible = ref(false)
const deleteTargetProjectId = ref('')
const deleteTargetProjectCode = ref('')
const deleteTargetProjectName = ref('')

// ==================== Action handlers (@event) ====================
// Format: screen-component-id | action description | ACT-XX reference
//
// Handlers that touch ONLY UI state (modal open/close) are implemented inline.
// Handlers that involve domain logic (API calls, navigation, RBAC) delegate to controller via TODO.

const onCreate = () => { /* TODO: controller */ }              // → btn_create | navigate to SC-03-02 (Step 1 new mode) | ACT-08
const onSearch = (_filters: any) => { /* TODO: controller */ } // → P-03-01 @search | call API-03-01 GET with filters + page=1 | ACT-04-01
const onClear = () => { /* TODO: controller */ }               // → P-03-01 @clear | reset table to default | ACT-04-02
const onEdit = (_item: any) => { /* TODO: controller */ }      // → btn_edit (col_actions) | navigate to SC-03-09/SC-03-10 | ACT-09
const onDelete = (_item: any) => {                             // → btn_delete (col_actions) | open DL-03-03 | ACT-11
  // UI state only — populate dialog props and show dialog
  deleteTargetProjectId.value = _item.project_id
  deleteTargetProjectCode.value = _item.project_code
  deleteTargetProjectName.value = _item.project_name
  isDeleteDialogVisible.value = true
}
const onRowClick = (_item: any) => {                           // → table row click | open DL-03-01 | ACT-07
  // UI state only — populate modal props and show modal
  selectedProjectId.value = _item.project_id
  isOverviewModalVisible.value = true
}
const onPageChange = (_page: number) => { /* TODO: controller */ }     // → P-08-06 @update:page | call API-03-01 with new page | ACT-06-01
const onPageSizeChange = (_size: number) => { /* TODO: controller */ } // → P-08-06 @update:page-size | call API-03-01 with new size | ACT-06-02

// Dialog handlers — UI state management + domain delegation
const onOverviewModalClose = () => {                           // → DL-03-01 @close | close modal | DL-03-01 ACT-04
  isOverviewModalVisible.value = false
}
const onDeleteConfirm = (_projectId: string) => {              // → DL-03-03 @confirm | call API-03-05 DELETE | DL-03-03 ACT-02
  isDeleteDialogVisible.value = false
  // TODO: controller — call API, show toast, refresh
}
const onDeleteCancel = () => {                                 // → DL-03-03 @cancel | close dialog | DL-03-03 ACT-03
  isDeleteDialogVisible.value = false
}

// ==================== UI Helpers ====================
// Pure display logic — no domain knowledge, only visual mapping.

const getStatusColor = (_status: string): string => {
  // → screen-component-id="col_status" | helper: map status to badge color
  // TODO: Map status to colors from SDD
  return 'default'
}
</script>
```

#### Style rules

```vue
<style scoped lang="scss">
// TODO: Add styles or reference external SCSS
// @use '@/assets/{module}/{feature}.scss';
</style>
```

### 7. Generate the registries file

Create a registries file at `view/{feature}_registries.ts` that contains the PatternRegistry for this screen:

```typescript
/**
 * PatternRegistry for {screen_code} — {screen_name}
 * Generated from Figma annotations on {date}
 *
 * Maps delegated SDD IDs → Vue component metadata
 */

export interface PatternProp {
  name: string           // Vue prop name (camelCase)
  type: string           // TypeScript type
  default?: string       // default value expression, or undefined if required
}

export interface PatternEmit {
  name: string           // event name
  payload?: string       // TypeScript type of payload, or undefined for void
}

export interface PatternSpec {
  sddId: string          // SDD identifier (e.g., 'P-03-01')
  sddName: string        // Human-readable name from SDD
  componentName: string  // Vue component name — NO SDD ID prefix
  fileName: string       // File name in src/common/components/{module}/ directory
  props: PatternProp[]   // Props derived from child SDD interface
  emits: PatternEmit[]   // Events emitted by this component
  elementMappings: Record<string, string>  // parent_id -> child_id from annotation
}

export const PATTERN_REGISTRY: Record<string, PatternSpec> = {
  // Populated per screen — example:
  // 'P-03-01': { sddId: 'P-03-01', componentName: 'SearchPanel', ... }
}
```

### 8. Generate placeholder component stubs

For each entry in the **PatternRegistry**, generate a stub component file at `src/common/components/{module}/{componentName}.vue` using the registry's `fileName` field. Components are **always** placed in the common folder because they will be used by multiple screens (e.g., `DeleteConfirmDialog` is triggered from SC-02-01, SC-03-01, and SC-03-08; `ProjectOverviewModal` is triggered from SC-02-01 and SC-03-01).

```vue
<template>
  <!-- Pattern: {sddId} — {sddName} -->
  <!-- Resolved via PatternRegistry['{sddId}'] -->
  <!-- Element mappings from parent: {list of parent_id -> child_id} -->
  <div>
    <!-- TODO: Implement {sddId} elements -->
    <!-- Each element below should have screen-definition-document-id="{sddId}" -->
    <!-- and screen-component-id="{element_id}" matching its annotation -->
    <!-- Elements expected: -->
    <!-- {child_element_1}: {type} — {label} -->
    <!-- {child_element_2}: {type} — {label} -->
  </div>
</template>

<script setup lang="ts">
/**
 * {componentName} — placeholder for {sddId}
 * Resolved from PatternRegistry['{sddId}']
 * Parent SDD: {Parent-SDD}
 *
 * TODO: Implement all elements from {sddId} spec
 */

interface Props {
  propName: PropType
  // ...
}

defineProps<Props>()

const emit = defineEmits<{
  eventName: [payload: PayloadType]
  // ...
}>()
</script>
```

**Component name rule:** Use `componentName` from the PatternRegistry directly. Examples:
- `SearchPanel.vue` (not `P0301SearchPanel.vue`)
- `DataTablePagination.vue` (not `P0806Pagination.vue`)
- `ProjectOverviewModal.vue` (not `DL0301OverviewModal.vue`)
- `DeleteConfirmDialog.vue` (not `DL0303DeleteConfirm.vue`)

### 9. Generate the component_id mapping file

Create a mapping file at `view/{feature}_cid_map.ts`:

```typescript
/**
 * Component ID mapping for {screen_code}
 * Generated from Figma annotations on {date}
 *
 * Every annotated UI element in the view has two attributes:
 *   screen-definition-document-id  — the SDD that defines this element
 *   screen-component-id            — the element's ID within that SDD
 *
 * All IDs come directly from Figma annotations. No fabricated IDs.
 */

export const CID_MAP = {
  // Zone A — Page Header
  // Annotation: "SC-03-01 page_title"
  page_title: { sdd: 'SC-03-01', element: 'page_title', type: 'Text', label: '工事一覧' },
  // Annotation: "SC-03-01 btn_create"
  btn_create: { sdd: 'SC-03-01', element: 'btn_create', type: 'Button', label: '＋ 新規作成' },

  // Zone B — Search Panel (delegated to P-03-01 → SearchPanel)
  // Child annotations: "P-03-01 project_code", "P-03-01 project_name", etc.
  // These are inside the SearchPanel component

  // Zone C — Result Header
  // Annotation: "SC-03-01 result_count"
  result_count: { sdd: 'SC-03-01', element: 'result_count', type: 'Text', label: '検索結果: XX件' },

  // Zone D — Data Table
  // Annotation: "SC-03-01 col_project_code"
  col_project_code: { sdd: 'SC-03-01', element: 'col_project_code', type: 'Column', label: '工事コード' },
  // Annotation: "SC-03-01 col_project_name"
  col_project_name: { sdd: 'SC-03-01', element: 'col_project_name', type: 'Column', label: '工事名称' },
  // Annotation: "SC-03-01 col_customer_name"
  col_customer_name: { sdd: 'SC-03-01', element: 'col_customer_name', type: 'Column', label: '客先' },
  // Annotation: "SC-03-01 col_status"
  col_status: { sdd: 'SC-03-01', element: 'col_status', type: 'Badge', label: 'ステータス' },
  // Annotation: "SC-03-01 col_actions"
  col_actions: { sdd: 'SC-03-01', element: 'col_actions', type: 'ActionColumn', label: '操作' },
} as const

export type ComponentId = keyof typeof CID_MAP
```

### 10. Register the route

Add a route entry for the new screen so it is accessible in the application.

#### 10a. Add ROUTE_NAMES entry (if missing)

Check `src/common/const/routes.ts` for an existing `ROUTE_NAMES` entry matching the SDD screen code (e.g., `SC_03_01`). If it does not exist, add one following the existing pattern:

```typescript
SC_XX_YY: 'sc-xx-yy', // {Screen Name from SDD}
```

#### 10b. Add route record

Identify the correct route file under `src/router/routes/` based on the module (e.g., `project.route.ts` for project screens). If no route file exists for the module, create one at `src/router/routes/{module}.route.ts` and register it in `src/router/main.route.ts`.

Add a route record following the existing pattern:

```typescript
{
  path: '{path from SDD}',
  name: ROUTE_NAMES.SC_XX_YY, // SC-XX-YY: {Screen Name}
  component: () => import('@/modules/{module}/{feature}/{verb}/view/{Feature}View.vue'),
  meta: {
    requiresAuth: true,
    title: '{screen title from SDD}',
    breadcrumbs: [
      { segment: '{module}', title: '{module display name}' },
      { segment: '{feature}', title: '{screen title}' }
    ]
  }
}
```

**Rules:**
- The `path` should be derived from the SDD's URL/navigation specification. If not specified in the SDD, infer from the module/feature structure (e.g., `projects/list`, `safety/ra-meetings`)
- Use lazy imports (`() => import(...)`) for the component
- Always set `requiresAuth: true` unless the SDD explicitly states the screen is public
- Breadcrumbs should reflect the navigation hierarchy from the SDD
- If the route file is new, import and spread it into `mainRoutes` children in `src/router/main.route.ts`

### 11. Present summary to the user

```
## Skeleton UI Generated: {screen_code} — {screen_name}

**Date:** {today's date}
**Figma node:** {node ID}
**SDD:** {screen_code}

### Files Created

| # | File | Description |
|---|------|-------------|
| 1 | `src/modules/{path}/{Feature}View.vue` | Main skeleton view |
| 2 | `src/common/components/{module}/SearchPanel.vue` | Pattern: P-03-01 (search) |
| 3 | `src/common/components/{module}/DataTablePagination.vue` | Pattern: P-08-06 (pagination) |
| 4 | `src/modules/{path}/{feature}_registries.ts` | PatternRegistry |
| 5 | `src/modules/{path}/{feature}_cid_map.ts` | Component ID mapping |

### Route

| File | Change |
|------|--------|
| `src/common/const/routes.ts` | Added `SC_XX_YY` route name (if new) |
| `src/router/routes/{module}.route.ts` | Added route record for `SC-XX-YY` |

### Registries

**PatternRegistry:** {M} delegated patterns registered

| # | SDD ID | Component Name | File | Props | Emits |
|---|--------|----------------|------|-------|-------|
| 1 | P-03-01 | `SearchPanel` | `SearchPanel.vue` | defaultState, parentScreen | search, clear |
| 2 | P-08-06 | `DataTablePagination` | `DataTablePagination.vue` | total, page, pageSize, pageSizeOptions | update:page, update:page-size |

### Element Coverage

| Category | Count | Details |
|----------|-------|---------|
| Direct elements (from {SDD-ID}) | X | Buttons, inputs, labels, columns, etc. |
| Pattern components | Y | SearchPanel, DataTablePagination, etc. |
| Total annotated elements | Z | Only annotation-sourced IDs |

### Next Steps

1. Wire the view to a controller (`useXxxController`)
2. Implement pattern placeholder components
3. Add validation rules from SDD
4. Connect to repository/usecase layers
5. Add styles (`@use '@/assets/{module}/{feature}.scss'`)
```

## Rules

### Annotation rules
- **Only annotated elements get ID attributes.** If a Figma element has no annotation, it does NOT receive `screen-definition-document-id` or `screen-component-id`.
- **No fabricated IDs.** Every `screen-definition-document-id` and `screen-component-id` value MUST come directly from a Figma annotation. Do not invent IDs like `lbl_page_title`, `zone_a_header`, `panel_search`, or `tbl_project_list`. If the annotation says `page_title`, use `page_title` — not `lbl_page_title`.
- **Two attributes, always together.** When an element is annotated, it always gets BOTH `screen-definition-document-id` AND `screen-component-id`. Never one without the other.

### Component rules
- **Always place components in `src/common/components/{module}/`.** Delegated pattern components (dialogs, search panels, pagination, modals) are always shared across multiple screens. For example, `DeleteConfirmDialog` is used by SC-02-01, SC-03-01, and SC-03-08; `ProjectOverviewModal` is used by SC-02-01 and SC-03-01. **Never** place them in `view/components/` — always use the common folder.
- **Use the PatternRegistry** to resolve delegated SDDs to Vue components. Component names are descriptive (derived from SDD purpose), **never** prefixed with the SDD ID.
- **Delegated patterns become placeholders.** Do NOT try to fully implement child SDD components — generate a stub with TODO comments listing the expected elements.
- **Follow project architecture.** Use `<script setup lang="ts">`, Vuetify components, the standard folder structure.
- **Use the SDD as the source of truth** for element labels, types, and behavior — not the Figma visual appearance.
- **Table columns** must each have their own annotation attributes in the column slot template.
- **Child components must show their identity.** Each placeholder component stub (`SearchPanel.vue`, etc.) MUST have a file-level comment in `<script setup>` identifying which SDD it implements and which parent SDD delegates to it. Example: `// P-03-01 — 工事検索パターン / Project Search (3-State) | Parent: SC-03-01`

### Domain / UI separation rules
- **Domain state and UI state are completely separate sections.** Never intertwine domain refs (API data, pagination, search) with UI refs (modal visibility, selected item for dialogs). They must be in clearly labeled, distinct sections.
- **Domain state section** is a single flat block — do NOT split into 1-way and 2-way binding subsections. All domain refs go together because they will all be replaced by a single `storeToRefs()` call.
- **Domain refs are placeholders for Pinia.** Generate them as `ref()` with a TODO comment showing the `storeToRefs(useXxxStore())` wiring pattern. When the store is implemented, the entire domain state section gets replaced by one destructure.
- **UI state section** contains only view-local refs: modal/dialog visibility (`isXxxVisible`), selected items for dialog props (`selectedProjectId`, `deleteTarget*`). These are NEVER provided by the store.
- **Handlers that touch only UI state** (opening/closing a modal, populating dialog props) are implemented inline with actual code. **Handlers that involve domain logic** (API calls, navigation, RBAC checks) use `/* TODO: controller */` and delegate to the store/controller.
- **No business logic.** This skill generates UI skeleton only. No API calls, no real validation. Route registration is handled in step 10.

### Comment rules
- **Comment every import with its SDD identity.** Each component import MUST have a trailing comment with the SDD ID and name it implements. Example: `import SearchPanel from './components/SearchPanel.vue' // P-03-01 — 工事検索パターン`
- **Comment every ref with its component-id.** If a `ref` is bound to a component that has a `screen-component-id`, the ref declaration MUST include a trailing comment with that component-id. Example: `const pageTitle = ref('工事一覧') // → screen-component-id="page_title"`
- **Comment every handler with component-id, action, and ACT.** Each handler MUST include a trailing comment in the format: `screen-component-id | action description | ACT-XX reference`. Example: `const onCreate = () => { /* TODO: controller */ } // → btn_create | navigate to SC-03-02 | ACT-08`
- **Include SDD specification block.** The script header MUST contain a comprehensive SDD spec comment covering: screen purpose, layout zones, component specs with element numbers, full ACT reference table, RBAC rules, and API mapping.
