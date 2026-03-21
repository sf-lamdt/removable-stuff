---
name: lint-quality-gates
description: >
  Automated quality gates check on Vue/TS files. Detects: memory leaks (uncleaned setTimeout/setInterval),
  dead code (unused imports/computed), global CSS issues (!important, atomic classes),
  and type safety issues (any types, deprecated APIs). Input: glob pattern of files to check.
---

# Lint Quality Gates

Automated quality gates check on Vue/TypeScript files. Detects patterns that are difficult to catch with standard ESLint or that require SDD/context awareness.

## Prerequisites

- **mjdk MCP server** available (provides `get_fe_rule`)
- Files to check must exist in the codebase

## Inputs

The user provides:
1. **Glob pattern** of files to check (e.g., `src/common/**/*.vue`, `src/modules/**/*.ts`)

## Quality Gates

### Gate 1: Memory Leaks

Check for `setTimeout`/`setInterval` without cleanup:

```
❌ setTimeout(() => { ... }, duration)  // no clearTimeout in onBeforeUnmount
❌ setInterval(() => { ... }, interval)  // no clearInterval in onBeforeUnmount

✅ const timer = setTimeout(...)
onBeforeUnmount(() => clearTimeout(timer))
```

**Severity:** Critical — causes memory leaks in SPA navigation

### Gate 2: Dead Code

Check for:
- Imports that are never used (no reference in file)
- Computed properties that are returned but never referenced in template
- `ref(true)` or mock values that remain after RBAC infrastructure is wired
- `validCount` or similar computed that is never displayed

```
❌ import { useUserStore } from '@/stores/user'  // imported but never used
❌ const unused = ref('')  // declared but never used
❌ const validCount = computed(...)  // value is never rendered
```

**Severity:** Warning — bloats bundle, confuses readers

### Gate 3: Global CSS Issues

Check `.scss` files for:
- `!important` declarations in global scope
- Atomic utility classes (`.gap-*`, `.cursor-*`, `.flex-*`) without project prefix

```
❌ background-color: #f8f9fa !important
❌ .gap-2 { gap: 8px; }  // global scope
✅ .gap-2 { gap: 8px; }  // scoped only
```

**Severity:** Warning — causes style conflicts

### Gate 4: Type Safety

Check for:
- `any` type usage (except in catch blocks which should be `unknown`)
- `catch (err: any)` — should be `catch (err: unknown)`
- Deprecated DOM APIs: `e.keyCode` (use `e.key`)
- `Record<string, any>` return types

```
❌ (item: any): void
❌ catch (err: any)
❌ if (e.keyCode === 13)
✅ catch (err: unknown)
✅ if (e.key === 'Enter')
```

**Severity:** Critical for `any`, Warning for deprecated APIs

### Gate 5: Async Safety

Check for:
- Async composables that swallow errors without re-throwing
- Race conditions in dialog/async patterns

```
❌ try { await upload() } catch { /* silent */ }
❌ isSubmitting.value = true; emit('submit'); isSubmitting.value = false  // synchronous after emit
```

**Severity:** Warning

### Gate 6: Constants Duplication

Check for:
- Status badge colors defined in both `entities/` and `constants/`
- Calendar day names duplicated across files
- URLs with identical paths under different keys

```
❌ DEFAULT_STATUS_BADGE_MAP (entities) vs STATUS_BADGE_COLORS (constants)
❌ DAY_OF_WEEK_NAMES in entities AND constants
❌ ADMIN_MASTER_SYNC_UPLOAD === MASTER_SYNC_UPLOAD (identical values)
```

**Severity:** Warning — violates single source of truth

### Gate 7: Barrel Export Integrity

Check `index.ts` barrel exports:
- Exported name matches the actual file/component name
- All exported files exist

```
❌ export { SelectField } from './DropdownField.vue'  // name mismatch
❌ export { TextField } from './TextInputField.vue'  // name mismatch
✅ export { DropdownField } from './DropdownField.vue'
```

**Severity:** Critical — causes TypeScript compile failures

## Workflow

### 1. Identify files to check

Parse the glob pattern and list all matching files.

### 2. Run each gate — in parallel

For each gate, scan all files simultaneously and collect findings.

### 3. Aggregate findings

Group by severity:
- **Critical** — must fix before production
- **Warning** — should fix in current sprint
- **Info** — nice to have

### 4. Output report

```
## Quality Gates Report

**Date:** {today}
**Scope:** {glob pattern}
**Files checked:** {N}

### Critical

| # | File | Line | Issue | Gate |
|---|------|------|-------|------|
| 1 | src/common/components/Form.vue | 42 | `item: any` type | Gate 4 |
| 2 | src/common/components/index.ts | 15 | Export 'SelectField' → non-existent file | Gate 7 |

### Warning

| # | File | Line | Issue | Gate |
|---|------|------|-------|------|
| 1 | src/modules/approval/view/Approve.vue | 23 | setTimeout without clearTimeout | Gate 1 |
| 2 | src/common/components/Table.vue | 67 | !important in global scss | Gate 3 |
| 3 | src/common/const/calendar.vue | 12 | DAY_OF_WEEK_NAMES duplicated in entities | Gate 6 |

### Info

| # | File | Line | Issue | Gate |
|---|------|------|-------|------|
| 1 | src/modules/project/view/Project.vue | 8 | Unused import useUserStore | Gate 2 |

### Summary

| Gate | Critical | Warning | Info |
|------|----------|---------|------|
| Gate 1 (Memory) | 0 | 1 | 0 |
| Gate 2 (Dead Code) | 0 | 0 | 1 |
| Gate 3 (CSS) | 0 | 1 | 0 |
| Gate 4 (Type Safety) | 1 | 0 | 0 |
| Gate 5 (Async) | 0 | 0 | 0 |
| Gate 6 (Duplication) | 0 | 1 | 0 |
| Gate 7 (Barrel) | 1 | 0 | 0 |
| **Total** | **2** | **3** | **1** |

### Recommendations

1. Fix all Critical issues before merging
2. Add ESLint rules to catch Gate 4 (type safety) automatically
3. Create shared composables for dialog focus trap (reduces Gate 2 dead code)
```

## Rules

### Gate thresholds
- **Critical:** Any issue that causes runtime errors, memory leaks, or compile failures
- **Warning:** Issues that violate architecture rules, cause style conflicts, or produce incorrect behavior
- **Info:** Style violations, unused code, minor duplication

### False positive handling
- `setTimeout` in test files is exempt from Gate 1
- `any` types in Vuetify slot content (`#default`, `#item`) may be acceptable — document with `// eslint-disable-next-line`
- Global utility classes prefixed with project namespace (e.g., `.md-gap-2`) are acceptable

### File exclusions
By default, exclude:
- `node_modules/`
- `*.test.ts`, `*.spec.ts` (test files)
- Generated files (`*.generated.ts`)
