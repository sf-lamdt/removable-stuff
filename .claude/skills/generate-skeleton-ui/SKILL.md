---
name: generate-skeleton-ui
description: >
  Generate skeleton Vue 3 + Vuetify components from an annotated Figma screen.
  Reads annotations (from /annotate-figma) on Figma nodes, filters by the target SDD ID,
  and generates a Vue file with every annotated UI element tagged with
  screen-definition-document-id and screen-component-id attributes.
  For screens (SC-XX-YY): creates a new View file with placeholder components for delegated patterns.
  For patterns/dialogs (P-XX-YY / DL-XX-YY): finds the existing placeholder component and implements it in-place.
  Input: Figma URL and SDD screen code (e.g., SC-03-01, P-03-01, DL-03-03).
---

# Generate Skeleton UI

Read annotations from an **already-annotated** Figma screen and generate a skeleton Vue 3 + Vuetify component file where **every annotated** UI element carries two traceability attributes: `screen-definition-document-id` and `screen-component-id`.

**Two modes:**
- **Screen mode** (`SC-XX-YY`) — creates a new View file; delegated SDDs become placeholder stubs
- **Pattern/Dialog mode** (`P-XX-YY` / `DL-XX-YY`) — locates the existing placeholder component in `src/common/components/` and implements it in-place

**Be fast** — fetch, parse, generate.

## Prerequisites

- **figma-ai-bridge plugin** running in Figma and connected
- **mjdk MCP server** available (provides `get_screen_text`)
- The Figma screen **must already be annotated** using the `/annotate-figma` skill. This skill reads those annotations — it does NOT create them.

## Inputs

The user provides:
1. **Figma URL** — a Figma link to the annotated screen
2. **SDD screen code** — e.g., `SC-03-01` (the primary SDD this screen implements)

## SDD Type Detection

Before starting the workflow, determine the **type** of the input SDD code:

| Prefix | Type | Behavior |
|--------|------|----------|
| `SC-XX-YY` | **Screen** | Create a new View file (standard workflow — steps 1–9 below) |
| `P-XX-YY` | **Pattern** (common component) | Find existing placeholder component and implement into it |
| `DL-XX-YY` | **Dialog** (common component) | Find existing placeholder component and implement into it |

### If Pattern or Dialog (`P-XX-YY` / `DL-XX-YY`):

Skip the standard screen workflow. Instead, follow the **Pattern/Dialog Implementation Workflow** (see section below after step 9).

### If Screen (`SC-XX-YY`):

Proceed with the standard workflow (steps 1–9).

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
  fileName: string       // File name in src/common/components/ directory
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
import SearchPanel from '@/common/components/SearchPanel.vue'              // P-03-01 — 工事検索パターン
import DataTablePagination from '@/common/components/DataTablePagination.vue'  // P-08-06 — データテーブル
import ProjectOverviewModal from '@/common/components/ProjectOverviewModal.vue' // DL-03-01 — 工事概要モーダル
import DeleteConfirmDialog from '@/common/components/DeleteConfirmDialog.vue'   // DL-03-03 — 削除確認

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

### 7. Register the route

Add a route entry for the new screen so it is accessible in the application.

#### 7a. Add ROUTE_NAMES entry (if missing)

Check `src/common/const/routes.ts` for an existing `ROUTE_NAMES` entry matching the SDD screen code (e.g., `SC_03_01`). If it does not exist, add one following the existing pattern:

```typescript
SC_XX_YY: 'sc-xx-yy', // {Screen Name from SDD}
```

#### 7b. Add route record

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

### 8. Update UI list tracker

After generating the skeleton, check `ui-list.csv` (in the project root) to track which screens have been generated:

1. **Read** `ui-list.csv`
2. **Check** if the input SDD screen code (e.g., `SC-03-01`) already exists in the `SCREEN NAME` column
3. **If NOT listed**, append a new row: `{screen_code},` (with empty STATUS)
4. **If already listed**, do nothing — no duplicates

Also check all **delegated pattern SDD IDs** discovered during generation (e.g., `P-03-01`, `DL-03-03`). For each one that is not already in `ui-list.csv`, append it as well.

### 9. Present summary to the user

```
## Skeleton UI Generated: {screen_code} — {screen_name}

**Date:** {today's date}
**Figma node:** {node ID}
**SDD:** {screen_code}

### Files Created

| # | File | Description |
|---|------|-------------|
| 1 | `src/modules/{path}/{Feature}View.vue` | Main skeleton view (with inline component IDs) |
| 2 | `src/common/components/{ComponentName}.vue` | Placeholder stub per delegated pattern |

### Route

| File | Change |
|------|--------|
| `src/common/const/routes.ts` | Added `SC_XX_YY` route name (if new) |
| `src/router/routes/{module}.route.ts` | Added route record for `SC-XX-YY` |

### Delegated Patterns

| # | SDD ID | Component Name | Props | Emits |
|---|--------|----------------|-------|-------|
| 1 | P-03-01 | `SearchPanel` | defaultState, parentScreen | search, clear |
| 2 | P-08-06 | `DataTablePagination` | total, page, pageSize, pageSizeOptions | update:page, update:page-size |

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

---

## Pattern/Dialog Implementation Workflow (P-XX-YY / DL-XX-YY)

When the input SDD code is a **pattern** (`P-XX-YY`) or **dialog** (`DL-XX-YY`), the component already exists as a placeholder stub in `src/common/components/`. This workflow **implements** the placeholder — replacing the stub template and script with a fully structured skeleton.

### PD-1. Locate the existing placeholder component

Search `src/common/components/` for a `.vue` file whose `<script setup>` header comment contains the input SDD ID (e.g., `P-03-01` or `DL-03-03`).

- If found → this is the target file to implement into
- If NOT found → check the **PatternRegistry** in this skill for the expected `fileName`. If still not found, create a new file at `src/common/components/{ComponentName}.vue`

### PD-2. Fetch data — in parallel

Run simultaneously:

**a) Fetch all annotations from the Figma screen:**

Use `get_annotations` MCP tool with the node ID extracted from the Figma URL.

**b) Export the Figma screen as an image:**

Use `export_node_as_image` MCP tool (`format: PNG`, `scale: 2`).

**c) Fetch the SDD document:**

Use `get_screen_text` mjdk MCP tool with the pattern/dialog SDD ID (e.g., `P-03-01`).

**d) Scan the Figma design tree:**

Use `scan_nodes_by_types` (`types: ["INSTANCE", "COMPONENT", "FRAME"]`) and `scan_text_nodes` on the screen node.

### PD-3. Filter annotations — only this pattern/dialog

From the annotations, keep **only** annotations whose first token matches the input SDD ID:
- e.g., for `P-03-01`: keep `P-03-01 btn_search`, `P-03-01 project_code`, etc.
- Discard `SC-XX-YY` annotations (those belong to the parent screen)
- Discard `NO_ASSOCIATED_SDD_FOUND`

### PD-4. Parse SDD into element specs

Same as step 4 in the screen workflow — extract each UI element's specification (id, label, type, section, validation, behavior, states, format) from the SDD text.

### PD-5. Generate the component implementation

**Overwrite** the existing placeholder file with a fully structured skeleton component. The implementation follows the same conventions as screen generation but adapted for a reusable component:

#### Template rules for patterns/dialogs

- Every annotated element gets `screen-definition-document-id` and `screen-component-id` attributes (same two-attribute system as screens)
- Use Vuetify components matching the SDD element types
- Dialogs (`DL-XX-YY`) wrap content in `<v-dialog>` with `v-model` computed from props
- Patterns (`P-XX-YY`) render as a self-contained section (e.g., `<v-card>` for search panels)
- Match the visual layout from the Figma screenshot

#### Script rules for patterns/dialogs

The `<script setup>` block follows a simplified version of the screen format:

```vue
<script setup lang="ts">
// ==================== {SDD-ID} — {SDD Name JP} / {SDD Name EN} ====================
// Generated: {date} | Figma node: {node_id}
// Parent screens: {list of parent SC-XX-YY screens that delegate to this component}
// Purpose: {purpose from SDD}
//
// ==================== SDD Specification ====================
//
// Component: {SDD-ID} — {name}
// Elements:
//   #1 {element_id} ({type}), #2 {element_id} ({type}), ...
//
// ACT Reference:
//   ACT-01: {description}
//   ...
//
// ====================================================================================

import { ref, computed } from 'vue'

// ==================== Props & Emits ====================
// Props and emits are preserved from the existing placeholder (they define the component's contract)

const props = defineProps<{
  // ... preserved from placeholder or derived from SDD
}>()

const emit = defineEmits<{
  // ... preserved from placeholder or derived from SDD
}>()

// ==================== Internal state ====================
// Component-local refs for managing internal UI state (NOT domain state).
// Domain data comes via props from the parent screen.

const internalVisible = computed({
  get: () => props.visible ?? false,
  set: (val: boolean) => { if (!val) emit('cancel') },
})  // (for dialogs only)

// ==================== Action handlers ====================
// Format: screen-component-id | action description | ACT-XX reference

const onSearch = () => { emit('search', { /* TODO: collect form values */ }) }  // → btn_search | emit search with filters | ACT-01
const onCancel = () => { emit('cancel') }  // → btn_cancel | close dialog | ACT-03

// ==================== UI Helpers ====================
// Pure display logic local to this component.
</script>
```

#### Key differences from screen generation

| Aspect | Screen (`SC-XX-YY`) | Pattern/Dialog (`P-XX-YY` / `DL-XX-YY`) |
|--------|---------------------|------------------------------------------|
| File location | `src/modules/{module}/{feature}/{verb}/view/` | `src/common/components/` (in-place replacement) |
| Domain state section | Yes — placeholder refs for `storeToRefs` | **No** — all data comes via props |
| UI state section | Yes — modal visibility, selected items | **Minimal** — only component-internal state |
| Props & Emits | None (it's a page) | **Preserved** from existing placeholder stub |
| Route registration | Yes (step 7) | **No** — component is imported by parent screens |
| `storeToRefs` TODO | Yes | **No** — props are the data source |

### PD-6. Update UI list tracker

Same as step 8 — check `ui-list.csv` and mark the pattern/dialog SDD ID if not already listed.

### PD-7. Present summary

```
## Pattern/Dialog Implemented: {SDD-ID} — {SDD Name}

**Date:** {today's date}
**Figma node:** {node ID}
**SDD:** {SDD-ID}
**File:** `src/common/components/{ComponentName}.vue`

### Implementation Details

| # | Element | Type | screen-component-id |
|---|---------|------|---------------------|
| 1 | {label} | {type} | {element_id} |
| ... | ... | ... | ... |

### Props (preserved from placeholder)

| Prop | Type | Default |
|------|------|---------|
| {name} | {type} | {default} |

### Emits (preserved from placeholder)

| Event | Payload |
|-------|---------|
| {name} | {type} |

### Element Coverage

| Category | Count |
|----------|-------|
| Annotated elements | X |
| Total from SDD | Y |

### Next Steps

1. Wire parent screen(s) to pass correct props
2. Connect to controller/store for domain actions
3. Add validation rules from SDD
```

---

## Rules

### Annotation rules
- **Only annotated elements get ID attributes.** If a Figma element has no annotation, it does NOT receive `screen-definition-document-id` or `screen-component-id`.
- **No fabricated IDs.** Every `screen-definition-document-id` and `screen-component-id` value MUST come directly from a Figma annotation. Do not invent IDs like `lbl_page_title`, `zone_a_header`, `panel_search`, or `tbl_project_list`. If the annotation says `page_title`, use `page_title` — not `lbl_page_title`.
- **Two attributes, always together.** When an element is annotated, it always gets BOTH `screen-definition-document-id` AND `screen-component-id`. Never one without the other.

### Component rules
- **Always place components in `src/common/components/` (flat, no module subfolder).** Delegated pattern components (dialogs, search panels, pagination, modals) are true global components shared across multiple screens. For example, `DeleteConfirmDialog` is used by SC-02-01, SC-03-01, and SC-03-08; `ProjectOverviewModal` is used by SC-02-01 and SC-03-01. **Never** nest them in a subfolder (e.g., `components/project/Component.vue`) — always place directly in `src/common/components/Component.vue`.
- **Use the PatternRegistry** to resolve delegated SDDs to Vue components. Component names are descriptive (derived from SDD purpose), **never** prefixed with the SDD ID.
- **Delegated patterns become placeholders (in screen mode).** When generating a screen (`SC-XX-YY`), do NOT fully implement child SDD components — generate a stub with TODO comments listing the expected elements. To fully implement a pattern/dialog, run this skill again with the pattern/dialog SDD code as input (pattern/dialog mode).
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
