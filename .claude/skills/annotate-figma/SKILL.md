---
name: annotate-figma
description: >
  Annotate Figma design nodes with SDD specification details — field names, types,
  validation rules, behaviors, and states. Use when asked to annotate a Figma screen,
  add spec annotations, label elements with SDD info, tag design nodes with their
  specification, or enrich a design with developer notes from an SDD.
  Input: Figma screen node and SDD screen code.
---

# Figma SDD Annotation

Annotate **every** Figma component with its corresponding SDD specification — field ID, type, validation, behavior, and states. All Figma components must have an associated annotation. **Be fast** — capture, fetch, scan, match, annotate.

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

**⚠️ Auto-fetch referenced SDDs:** After receiving the primary SDD, scan its text for references to other SDD documents — any ID matching `SC-XX-YY`, `P-XX-YY`, or `DL-XX-YY` patterns. Fetch each referenced SDD in parallel using `get_screen_text` to get full context for embedded patterns, linked dialogs, and shared components. For example, if SC-03-01 references `P-03-01` (search panel pattern) and `DL-03-03` (delete dialog), fetch both. This gives you complete field specs for embedded components that the primary SDD defers to (e.g., "See P-03-01 SDD for field specs #3–#15").

**c) Scan all component instances and frames:**

Use the `scan_nodes_by_types` MCP tool:
- `nodeId`: the screen node ID
- `types`: `["INSTANCE", "COMPONENT", "FRAME"]`

**d) Scan all text nodes:**

Use the `scan_text_nodes` MCP tool:
- `nodeId`: the screen node ID

### 3. Parse the SDD into a structured element list

Extract every UI element from the SDD. For each element, capture:

| Field | Description | Example |
|-------|-------------|---------|
| **id** | SDD field/element ID | `txt_project_name`, `btn_search`, `col_status` |
| **label** | Display label in the UI | `工事名称`, `検索`, `ステータス` |
| **type** | Control type | `TextInput`, `Button`, `Dropdown`, `Column`, `Label`, `Checkbox` |
| **section** | SDD section/zone it belongs to | `Zone B — Search Area`, `Zone D — Data Table` |
| **validation** | Validation rules if any | `Required`, `Max 100 chars`, `Numeric only` |
| **behavior** | Interactive behavior | `Navigates to detail screen`, `Opens DL-03-01`, `Disabled when no selection` |
| **states** | Relevant states | `Default / Disabled / Error`, `Visible when 工事区分=公共` |
| **format** | Display format if specified | `YYYY/MM/DD`, `#,###`, `XXX-XXXX` |

### 4. Match Figma nodes to SDD elements

Using the screenshot (visual reference), the SDD (specification), and the scan results (node inventory), match Figma nodes to SDD elements.

**Matching priority:**
1. **Text content** — text node `characters` matches an SDD label exactly or closely
2. **Node name** — Figma node `name` matches an SDD element ID or label
3. **Visual position + type** — spatial match using screenshot context (e.g., a button in the header area matches an SDD header button)
4. **Component type** — INSTANCE nodes whose component name suggests a specific control type

**Matching rules:**
- Be generous: if a text node says "検索" and the SDD says "検索ボタン (Search button)", that's a match
- Match column headers to SDD table column definitions
- Match form labels to their corresponding SDD input elements
- Match buttons to SDD action definitions
- Ignore decorative/structural elements (dividers, spacers, background rectangles)

### 5. Filter out already-annotated nodes

Before annotating, use `get_annotations` on the root screen node to retrieve all existing annotations.

**Skip any node whose annotation already contains both an SDD ID (e.g., `btn_create`, `col_status`) and an implementation ID (not `TBD`).** These nodes are already fully annotated from a previous run.

Only proceed to annotate nodes that:
- Have **no annotation** at all, OR
- Have an annotation with `TBD` as the ID (incomplete — needs re-annotation)

This makes the skill **idempotent** — running it again on the same screen only fills in gaps, never duplicates.

### 6. Annotate ALL remaining Figma components

**Every Figma component (INSTANCE, COMPONENT, FRAME with meaningful content) that was not skipped in Step 5 must receive an annotation.** There are two cases:

#### Case A: Matched to SDD — annotate with SDD ID and element ID

Annotation is **exactly one line**, nothing else:

```
{SDD-ID} {element_id}
```

- `{SDD-ID}` — the screen/pattern/dialog ID from the SDD (e.g., `SC-03-01`, `P-03-01`, `DL-03-01`)
- `{element_id}` — the element's field/component ID as defined in the SDD (e.g., `btn_create`, `col_project_code`, `page_title`)

**Delegated references:** When the primary SDD delegates elements to a child SDD (pattern, dialog, sub-screen), there are two annotation types:

**Container annotation** — the Figma node that wraps the delegated pattern. Lists all element ID mappings from parent to child:

```
{Parent-SDD} {Child-SDD} [parent_id -> child_id; parent_id -> child_id; ...]
```

**Child element annotation** — each individual element inside the delegated pattern:

```
{Child-SDD} {child_element_id}
```

**Examples:**

Direct element (defined in the primary SDD itself):
```
SC-03-01 page_title
```

```
SC-03-01 btn_create
```

```
SC-03-01 col_project_code
```

Container that delegates to a search pattern (lists all mappings):
```
SC-03-01 P-03-01 [project_code_label -> project_code_label; project_code_input -> project_code_input; project_name_label -> project_name_label; btn_search -> btn_search]
```

Container that delegates to a table/pagination pattern:
```
SC-03-01 P-08-06 [pagination -> pagination_prev; pagination -> pagination_next; page_size -> page_size]
```

Child elements inside the delegated pattern:
```
P-03-01 btn_search
```

```
P-03-01 project_code_input
```

```
P-08-06 pagination_prev
```

```
P-08-06 page_size
```

That's it. No type, no label, no description. Just the SDD reference and the element ID.

#### Case B: NOT in SDD — annotate as unspecified

For Figma components that have **no matching SDD element**, annotation is exactly one line:

```
NO_ASSOCIATED_SDD_FOUND
```

No description, no component name. Just the marker.

This ensures **100% annotation coverage** — every Figma component gets an annotation.

**Skip only truly decorative/structural elements:** dividers, spacers, background fills, and purely layout frames (auto-layout wrappers with no semantic meaning). If in doubt, annotate it.

### 7. Annotate in Figma

Apply annotations using `set_multiple_annotations`:

```json
{
  "nodeId": "<root screen node>",
  "annotations": [
    {
      "nodeId": "<figma node id>",
      "labelMarkdown": "P-03-01 btn_search"
    },
    {
      "nodeId": "<figma node id>",
      "labelMarkdown": "NO_ASSOCIATED_SDD_FOUND"
    }
  ]
}
```

**Batch size:** Annotate in batches of **20** to avoid timeout issues.

### 8. Present summary report to the user

After annotating, present a report with **two mandatory sections**:

```
## Annotation Report: {screen_code} — {screen_name}

**Date:** {today's date}
**Figma node:** {node ID}
**Total annotations applied:** {count}

---

### Section 1: In SDD but NOT in Figma

SDD elements that have no corresponding Figma component in the design.

| # | SDD ID | Label | Type | Section | Notes |
|---|--------|-------|------|---------|-------|
| 1 | btn_export | Excel出力 | Button | Zone A — Header | Missing from design |
| 2 | chk_select_all | 全選択 | Checkbox | Zone D — Table | No matching component |
| 3 | col_approval_date | 承認日 | Column | Zone D — Table | Column not present in table |

**Total: X elements in SDD with no Figma match**

---

### Section 2: In Figma but NOT in SDD

Figma components that have no corresponding SDD element (annotated with "No SDD").

| # | Figma Node Name | Type | Node ID | Location | Notes |
|---|-----------------|------|---------|----------|-------|
| 1 | IconButton/Help | INSTANCE | I…;259:13700 | Header area | Help button not in spec |
| 2 | Badge/Version | INSTANCE | I…;259:13705 | Footer | Version badge not in spec |
| 3 | Tooltip/Info | INSTANCE | I…;259:13712 | Search area | Info tooltip not in spec |

**Total: Y Figma components with no SDD match**

---

### Coverage Summary

| Metric | Count |
|--------|-------|
| SDD elements matched & annotated | A |
| SDD elements NOT in Figma (Section 1) | B |
| Figma components NOT in SDD (Section 2) | C |
| Total annotations applied | A + C |
```

## Notes

- **Use both visual and data matching.** The screenshot helps confirm spatial matches, while scan data provides exact text and node IDs.
- **Annotations are additive.** This skill does NOT remove existing annotations. If you need to re-annotate, warn the user that duplicates may occur.
- **Keep annotations concise.** Include only what's in the SDD — do not invent validation rules or behaviors. If the SDD doesn't specify validation for a field, don't add a validation line.
- **Auto-fetch referenced SDDs.** The primary SDD often defers field specs to embedded patterns (`P-XX-YY`), linked dialogs (`DL-XX-YY`), or other screens (`SC-XX-YY`). Always fetch these referenced SDDs automatically so you have complete field definitions — especially for embedded patterns like P-03-01 whose fields appear directly in the design but are only documented in the pattern SDD. Note navigation targets in behavior lines (e.g., `Navigates to SC-02-01`) but don't annotate nodes on other screens.
- **Large screens.** For screens with 500+ nodes, focus on INSTANCE nodes and direct text children first. Offer to drill into sub-sections on request.
- **Table handling.** Annotate the table container with the table-level SDD info, individual column headers with their column definitions, and action buttons within rows with their action definitions.
