---
name: fill-gap
description: >
  Apply gap report resolutions to a Figma design. Reads a gap report markdown file
  (from gap-reports/), parses rows with non-empty Resolution columns, and executes
  each resolution as Figma edits. Use when asked to fix gaps, apply resolutions,
  fill gaps, or update a Figma design based on a gap report.
---

# Fill Gap — Apply Resolutions to Figma

Read a gap report and apply each resolution to the Figma design. **Be fast** — read, plan, execute, confirm.

## Prerequisites

- **figma-ai-bridge plugin** running in Figma and connected
- A gap report file exists at `gap-reports/{screen_code}_gap_report.md`
- The Figma file is open to the correct screen

## Inputs

The user provides:
1. **Screen code** — e.g., `SC-03-01` (used to find `gap-reports/SC-03-01_gap_report.md`)
2. **Figma node** — either a Figma link or current selection (the screen to modify)

If only a screen code is given, look for the gap report at `gap-reports/{screen_code}_gap_report.md`.

## Workflow

### 1. Read the gap report

Read the markdown file and parse the gaps table. Extract only rows where the **Resolution** column is **not empty**. These are the actionable items.

### 2. Navigate to the Figma screen

Extract the Figma node ID from the report header (`**Figma node:**` line) or from the user's input. Use `get_node_info` to confirm the node exists and get its structure.

### 3. Scan the current design

Before making changes, scan the screen to understand its structure:

```
scan_text_nodes — get all text nodes and their content
scan_nodes_by_types — get frames, instances, components
```

This gives you a map of existing elements to work with.

### 4. Execute resolutions one by one

For each actionable gap, apply the resolution using the appropriate Figma MCP tools. Common resolution patterns:

#### Text changes (rename, fix label, show full text)

Use `scan_text_nodes` to find the node by its current text, then `set_text_content` to update:

```
set_text_content — change a single text node's content
set_multiple_text_contents — batch update multiple text nodes
```

**Example:** "Remove extra 名 from 工事責任者名" → find text node with "工事責任者名", set content to "工事責任者"

#### Add missing elements (buttons, inputs, labels)

1. Find a similar existing element to use as reference (e.g., find an existing button to clone)
2. Use `clone_node` to duplicate it
3. Use `set_text_content` to update the cloned element's label
4. Use `move_node` to position it correctly
5. Use `resize_node` if size adjustment is needed

**Example:** "Add [Excel出力] button" → find an existing button, clone it, change text to "Excel出力", position it in the result header area

#### Hide/remove elements

Use `set_visibility` to hide elements or `delete_node` to remove them:

```
set_visibility — hide a node (visible: false)
delete_node — permanently remove a node
```

**Example:** "Hide action buttons for COMPLETED rows" → find the action buttons in completed rows, set visibility to false

#### Reorder or reposition elements

Use `move_node` to change position:

```
move_node — set x, y coordinates
```

### 5. Verify changes

After applying all resolutions, export a fresh screenshot to visually confirm:

```
export_node_as_image — PNG at scale 2
```

### 6. Update the gap report

After applying resolutions, update the gap report file to mark completed items. Add a `Status` note at the end of each resolved row's Resolution cell:

**Before:** `Add [Excel出力] button next to 検索結果 count`
**After:** `Add [Excel出力] button next to 検索結果 count ✅`

### 7. Tell the user

Show a summary of what was applied:
- How many resolutions were executed
- Which gaps were resolved
- Which gaps were skipped (and why, if any failed)
- The updated screenshot for visual confirmation

## Resolution Execution Guidelines

- **Work top-to-bottom** through the table — some resolutions may depend on earlier ones.
- **Clone over create** — when adding a new element, always clone an existing similar element first. This preserves styling, font, colors, and component structure. Only create from scratch if no suitable element exists.
- **Confirm node identity** — before changing a node, verify it's the right one by checking its text content, name, or position. Don't modify the wrong element.
- **Skip unresolvable items** — if a resolution is ambiguous or requires information you don't have, skip it and note why.
- **Preserve layout** — when adding or moving elements, respect the existing spacing and alignment patterns.

## Notes

- Only apply resolutions that are explicitly written in the Resolution column. Do not invent fixes for gaps with empty Resolution cells.
- If a resolution requires creating complex components (e.g., a full modal dialog), note it as "requires manual design" and skip.
- The gap report's Figma node ID may use `:` separators — use it as-is for MCP tool calls.
