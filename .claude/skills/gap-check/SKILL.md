---
name: gap-check
description: >
  Check for gaps between a Figma screen design and its SDD (Software Design Document).
  Use when asked to compare a Figma screen against its spec, find mismatches between
  design and documentation, verify screen-SDD alignment, or do a gap analysis.
  Takes a Figma screen node and a screen code (e.g., SC-01-03), pulls the screenshot
  and SDD, then reports discrepancies.
---

# Figma–SDD Gap Check

Compare a Figma screen screenshot against its SDD specification and report gaps. **Be fast** — capture, fetch, compare, report.

## Prerequisites

- **figma-ai-bridge plugin** running in Figma and connected
- **mjdk MCP server** available (provides `get_screen_text`)
- Helper: `scripts/figma_cmd.mjs <channel> <command> [paramsJSON]`

## Inputs

The user provides:
1. **Figma screen** — either a selected node or a node ID from a Figma link
2. **Screen code** — e.g., `SC-01-03` or `DL-03-01`

## Workflow — Do This Quickly

### 1. Get the Figma screen node

If the user provides a Figma link, extract the node ID from the URL (the `node-id` query parameter, URL-decoded: replace `%3A` with `:`). If no link, use `get_selection` to get the currently selected node.

### 2. Capture screenshot and fetch SDD in parallel

Run both of these simultaneously:

**a) Export the Figma screen as an image:**

Use the `export_node_as_image` MCP tool:
- `nodeId`: the screen node ID
- `format`: `PNG`
- `scale`: `2` (for readability)

This returns base64 image data — you can view it directly.

**b) Fetch the SDD document:**

Use the `get_screen_text` mjdk MCP tool:
- `id`: the screen code (e.g., `SC-01-03`)

This returns the screen specification text including all UI elements, labels, states, behaviors, and related dialogs.

### 3. Compare screenshot vs SDD

Visually inspect the screenshot and compare against the SDD document. Check for gaps in these categories:

| Category | What to check |
|----------|---------------|
| **Missing elements** | UI elements in SDD but not visible in design, or in design but not in SDD |
| **Text mismatches** | Labels, placeholders, button text, error messages that differ between SDD and design |
| **Layout differences** | Element ordering, grouping, or positioning that contradicts the SDD |
| **State coverage** | States described in SDD (empty, loading, error, disabled) not represented in design |
| **Interactive elements** | Buttons, inputs, toggles, dropdowns specified in SDD but missing or different in design |
| **Data display** | Tables, lists, cards with columns/fields that don't match SDD |
| **Navigation** | Links, tabs, menus specified in SDD but absent in design |
| **Dialog/Modal** | Dialogs referenced in SDD but not designed (check related dialogs from SDD output) |

### 4. Write gap report to file

Write the report to a markdown file at: `gap-reports/{screen_code}_gap_report.md` (e.g., `gap-reports/SC-03-01_gap_report.md`).

Create the `gap-reports/` directory if it doesn't exist.

**File format:**

```markdown
# Gap Report: {screen_code} — {screen_name}

**Date:** {today's date}
**Figma node:** {node ID}
**SDD version:** {version from SDD header}

## Gaps

| # | Category | SDD says | Design shows | Severity | Resolution |
|---|----------|----------|--------------|----------|------------|
| 1 | Element | [Excel出力] button in result header | Not present | HIGH | Add [Excel出力] button next to 検索結果 count |
| 2 | Text | Column header: 工事責任者 | Column header: 工事責任者名 | LOW | |
| 3 | Layout | Pagination format: ページ X/Y | Shows: 1-10 of 15 | LOW | |

## Summary

X gaps found (Y HIGH, Z LOW).
```

**Severity rules:**
- **HIGH** — A UI element specified in the SDD is **not present** in the design (missing entirely), or the design has an element **not mentioned** in the SDD
- **LOW** — Everything else: text/label differences, formatting mismatches, layout variations, style differences, date formats, data format discrepancies, etc. These are appearance-level differences and do not count as HIGH

⚠️ **Only missing/extra elements are HIGH.** If an element exists in both but looks different (wrong label, wrong format, wrong color, wrong position), that is LOW.

**Resolution column rules:**
- If you are **very confident** about what needs to be done to fix the gap (e.g., a clearly missing button that just needs to be added), write a short resolution.
- If you are **not confident** or the fix requires design/BA judgment, leave the Resolution cell **blank**. The user will fill it in later.

### 5. Tell the user

After writing the file, tell the user the file path and print the one-line summary: X gaps found (Y HIGH, Z LOW).

## Notes

- **Only use screenshot + SDD.** Do not scan individual Figma nodes or text — rely solely on visual comparison of the exported image against the SDD text.
- **Be objective.** Report what's different, not what's wrong. The gap could be intentional.
- **Related dialogs matter.** The SDD output includes related dialogs — check if those are also designed (ask the user if you need to check additional frames).
- **Scale 2x** is used for the screenshot to ensure small text is readable.
- If the screenshot is too large or complex, focus on the most visible/important elements first.
