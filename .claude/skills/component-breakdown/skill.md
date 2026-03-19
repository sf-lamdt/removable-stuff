---
name: component-breakdown
description: >
  Map Figma screen components to their SDD definitions using atomic design hierarchy.
  Input: Figma screen node and SDD screen code. Exports the screenshot, fetches the SDD,
  scans all design elements, then classifies each component by atomic design level
  (atom/molecule/organism) and maps it to the SDD. Tables are decomposed into table,
  table-header, and table-row sub-components. Use when asked to break down components,
  map design to spec, trace elements to SDD, or link Figma nodes to their specification definitions.
---

# Screen Component Breakdown

Map every visible Figma component to its SDD definition, classify by atomic design level, and annotate the mapping directly in Figma. **Be fast** — capture, fetch, scan, match, annotate.

## Prerequisites

- **figma-ai-bridge plugin** running in Figma and connected
- **mjdk MCP server** available (provides `get_screen_text`)

## Inputs

The user provides:
1. **Figma screen** — either a selected node, a node ID, or a Figma link
2. **SDD screen code** — e.g., `SC-01-03` or `DL-03-01`

## Workflow — Do This Quickly

### 1. Get the Figma screen node

If the user provides a Figma link, extract the node ID from the URL (the `node-id` query parameter, URL-decoded: replace `%3A` with `:`). If no link, use `get_selection` to get the currently selected node.

### 2. Capture screenshot, fetch SDD, and scan design — in parallel

Run all four simultaneously:

**a) Export the Figma screen as an image:**

Use the `export_node_as_image` MCP tool:
- `nodeId`: the screen node ID
- `format`: `PNG`
- `scale`: `2` (for readability)

**b) Fetch the SDD document:**

Use the `get_screen_text` mjdk MCP tool:
- `id`: the screen code (e.g., `SC-01-03`)

**c) Scan all component instances and frames:**

Use the `scan_nodes_by_types` MCP tool:
- `nodeId`: the screen node ID
- `types`: `["INSTANCE", "COMPONENT", "FRAME"]`

**d) Scan all text nodes:**

Use the `scan_text_nodes` MCP tool:
- `nodeId`: the screen node ID

### 3. Build the component map

Using the screenshot (visual reference), the SDD (specification), and the scan results (node inventory), build a mapping between Figma elements and SDD definitions.

#### 3a. Atomic Design Classification

Classify every matched component into one of these levels:

| Level | Definition | Examples |
|-------|-----------|----------|
| **Atom** | Smallest indivisible UI element. Single-purpose, no children components. | Button, Input, Label, Badge, Icon, Dropdown, Checkbox, Radio |
| **Molecule** | A small group of atoms functioning together as a unit. | Form field (Label + Input), Search bar (Input + Button), Pagination control (Prev + Page info + Next) |
| **Organism** | A complex UI section composed of molecules and/or atoms. | Search panel, Data table, Page header, Action column, Result bar |

#### 3b. Table Decomposition

When a component is a **table**, always decompose it into three sub-components:

1. **Table (organism)** — the entire table container including header and all rows
2. **Table Header (molecule)** — the header row containing column labels; list each column header as an atom within it
3. **Table Row (molecule)** — a single data row template; list each cell type as an atom within it

Example decomposition:
```
Organism: ProjectTable
  ├─ Molecule: TableHeader
  │    ├─ Atom: ColumnHeader "工事コード"
  │    ├─ Atom: ColumnHeader "工事名称"
  │    └─ Atom: ColumnHeader "ステータス"
  └─ Molecule: TableRow (template)
       ├─ Atom: TextCell (工事コード)
       ├─ Atom: LinkCell (工事名称)
       ├─ Atom: BadgeCell (ステータス)
       └─ Molecule: ActionCell
            ├─ Atom: LinkButton "編集"
            └─ Atom: LinkButton "削除"
```

#### 3c. Matching Rules

1. **Parse the SDD** into a structured list of UI elements. Each SDD element typically has:
   - A label/name (e.g., `検索ボタン`, `工事名`, `ステータス`)
   - A type (button, input, column header, label, dropdown, checkbox, etc.)
   - Behavior/states (disabled, conditional visibility, etc.)
   - Section context (e.g., "search area", "result table", "header", "dialog")

2. **Match Figma nodes to SDD elements** using these signals (in priority order):
   - **Text content match** — text node `characters` matches an SDD label exactly or closely
   - **Node name match** — Figma node `name` matches an SDD element name
   - **Visual position + type** — a button-shaped instance in the header area matches an SDD header button
   - **Component type** — INSTANCE nodes whose component name suggests a specific control type (e.g., `Button`, `Input`, `Dropdown`)

3. **Group by SDD section** — organize matches by the SDD's logical sections (header, search area, table, pagination, dialogs, etc.)

4. **Flag unmatched items:**
   - SDD elements with no Figma match → "Missing in design"
   - Figma nodes with no SDD match → "Not in SDD"

### 4. Present the breakdown to the user

Show a structured breakdown organized by atomic level within each SDD section:

```
## Component Breakdown: {screen_code} — {screen_name}

### {SDD Section Name} (e.g., Zone A — Page Header)

| SDD # | Component | Atomic | SDD Element | Figma Node | Node ID | Status |
|-------|-----------|--------|-------------|------------|---------|--------|
| 1 | `btn_create` | Atom | ＋ 新規作成 | Button | I…;259:13695 | Matched |
| 2 | `page_title` | Atom | 工事一覧 | Text | I…;259:13694 | Matched |

### {Table Section} (e.g., Zone D — Data Table)

**Organism: ProjectTable** — `I…;259:13747`

**Molecule: TableHeader**

| SDD # | Component | Atomic | SDD Element | Figma Node | Node ID | Status |
|-------|-----------|--------|-------------|------------|---------|--------|
| 5 | `col_project_code` | Atom | 工事コード | table-header | I…;259:13750;108:8223 | Matched |
| 6 | `col_project_name` | Atom | 工事名称 | table-header | I…;259:13751;108:8223 | Matched |

**Molecule: TableRow (template)**

| SDD # | Component | Atomic | SDD Element | Figma Node | Node ID | Status |
|-------|-----------|--------|-------------|------------|---------|--------|
| 5 | `col_project_code` | Atom | TextCell | table-cell/text | I…;259:13750;108:8224 | Matched |
| 6 | `col_project_name` | Atom | LinkCell | table-cell/text | I…;259:13751;108:8224 | Matched |

**Molecule: ActionCell (inside TableRow)**

| SDD # | Component | Atomic | SDD Element | Figma Node | Node ID | Status |
|-------|-----------|--------|-------------|------------|---------|--------|
| 13 | `btn_edit` | Atom | 編集 | LinkButton | I…;107:6898 | Matched |
| 15 | `btn_delete` | Atom | 削除 | LinkButton (Danger) | I…;107:6902 | Matched |
| 14 | `btn_submit` | Atom | 申請 | — | — | Missing |
```

**Status values:**
- **Matched** — Figma node confidently maps to an SDD element
- **Partial** — Figma node exists but differs from SDD (wrong label, different type)
- **Missing** — SDD element has no corresponding Figma node
- **Not in SDD** — Figma node has no corresponding SDD element

### 5. Write breakdown report to file

Write the report to: `gap-reports/{screen_code}_component_breakdown.md`

**File format:**

```markdown
# Component Breakdown: {screen_code} — {screen_name}

**Date:** {today's date}
**Figma node:** {node ID}
**SDD version:** {version from SDD header}

## Summary

- Total SDD elements: X
- Matched: Y
- Partial: Z
- Missing in design: A
- Not in SDD: B

## Atomic Inventory

| Level | Count | Components |
|-------|-------|------------|
| Organism | N | e.g., SearchPanel, ProjectTable, PageHeader |
| Molecule | N | e.g., TableHeader, TableRow, ActionCell, SearchField, PaginationControl |
| Atom | N | e.g., Button, Input, Badge, LinkButton, Dropdown, ColumnHeader |

## Breakdown by Section

### {Section Name}

| SDD # | Component | Atomic | SDD Element | Figma Node | Node ID | Status |
|-------|-----------|--------|-------------|------------|---------|--------|
| ... |

### {Table Section}

**Organism: {TableName}** — `{node ID}`

**Molecule: TableHeader**

| SDD # | Component | Atomic | SDD Element | Figma Node | Node ID | Status |
|-------|-----------|--------|-------------|------------|---------|--------|
| ... |

**Molecule: TableRow (template)**

| SDD # | Component | Atomic | SDD Element | Figma Node | Node ID | Status |
|-------|-----------|--------|-------------|------------|---------|--------|
| ... |

### Unmatched Figma Nodes

| # | Figma Node | Type | Node ID | Notes |
|---|------------|------|---------|-------|
| ... |
```

### 6. Annotate matched nodes in Figma

Automatically annotate **Matched** nodes only (skip Partial, Missing, and Not in SDD). No user confirmation needed.

Use `set_multiple_annotations`:

```
set_multiple_annotations({
  nodeId: "<root screen node>",
  annotations: [
    {
      nodeId: "<figma node id>",
      labelMarkdown: "**SDD: <element name>** — <type> [<Atomic>] | Section: <section name>"
    },
    ...
  ]
})
```

**Annotation format:** `**SDD: {element name}** — {type} [{Atom|Molecule|Organism}] | Section: {section}`

**Batch size:** Annotate in batches of 20 to avoid timeout issues.

Do NOT annotate:
- **Partial** nodes (differences need review first)
- **Missing in design** (no Figma node exists)
- **Not in SDD** (no SDD element to reference)

### 7. Tell the user

After writing the file and annotating, tell the user:
- The file path
- Summary: X matched (annotated), Y partial, Z missing, W not in SDD
- Atomic inventory counts

## Notes

- **Use both visual and data matching.** The screenshot helps confirm spatial matches, while scan data provides exact text and node IDs.
- **Be generous with matching.** If a text node says "検索" and the SDD says "検索ボタン (Search button)", that's a match — the text node is the label inside the button.
- **Always decompose tables.** Never report a table as a single flat component. Always break it into Organism (table) → Molecule (header, row) → Atom (cells, buttons).
- **Nested components count.** A table row INSTANCE contains text nodes for each column — match the column text nodes to SDD table column definitions.
- **Ignore decorative elements.** Dividers, background rectangles, spacers, and purely structural frames don't need SDD mapping — skip them from the "Not in SDD" list.
- **Related dialogs.** If the SDD references related dialogs, note them in the report but don't scan separate frames unless the user asks.
- **Large screens.** For screens with 500+ nodes, focus on INSTANCE and direct text children of the main frame first, then drill into sub-sections on request.
