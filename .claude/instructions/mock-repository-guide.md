# Mock Repository Guide

Guide for using the mock repository architecture. This file describes the current mock system — **do NOT modify `mock-api-rules.md`** (that file covers different rules).

---

## How It Works

Mock is toggled via the `VITE_USE_MOCK` env flag in `.env`. It only affects the repository layer — controllers, usecases, and views are completely unaware of mock.

```
VITE_USE_MOCK=true  → repository.ts exports mock-repository  → returns mock-data
VITE_USE_MOCK=false → repository.ts exports real repository   → calls real API via BaseHttpClient
```

---

## File Structure Per API

```
src/api/{module}/{feature}/
  ├── types.ts              # DTO interfaces (shared by both real & mock)
  ├── repository.ts         # Real implementation + conditional export on last line
  ├── mock-repository.ts    # Mock implementation, returns mock-data with delay
  └── mock-data.ts          # Static data matching 100% with DTOs in types.ts
```

Shared utility: `src/common/utils/mock.ts` → `isMockEnabled()`, `mockDelay()`

---

## Creating Mock for a New API

### Step 1: Create `types.ts` as normal

### Step 2: Create `repository.ts` — write full real code, then add conditional export

```typescript
import { isMockEnabled } from '@/common/utils/mock'
import createMockXxxRepository from './mock-repository'

// ... real implementation remains 100% unchanged ...

export default isMockEnabled() ? createMockXxxRepository : createXxxRepository
```

### Step 3: Create `mock-data.ts`

```typescript
import type { XxxResponseDTO } from './types'

export const mockXxxResponse: XxxResponseDTO = {
  // data matching the interface, use realistic Japanese data
}
```

### Step 4: Create `mock-repository.ts`

```typescript
import { mockDelay } from '@/common/utils/mock'
import type { XxxRepository } from './repository'
import { mockXxxResponse } from './mock-data'

const createMockXxxRepository = (): XxxRepository => ({
  doThing: async () => {
    await mockDelay()
    return mockXxxResponse
  },
})

export default createMockXxxRepository
```

---

## Mandatory Rules

1. **Do NOT modify real code inside the factory function** — only add 2 import lines + change the last export line
2. **mock-repository MUST implement ALL methods** from the repository interface — missing method = runtime error
3. **mock-data MUST have explicit type annotation** (`: XxxResponseDTO`) and match the interface in types.ts exactly
4. **Every method in mock-repository MUST call `await mockDelay()`** before returning
5. **Do NOT import mock-data into controllers/usecases/views** — mock lives only in `src/api/`

---

## Toggling Mock

```bash
# Enable mock (no backend needed)
VITE_USE_MOCK=true

# Disable mock (call real backend)
VITE_USE_MOCK=false
```

After changing `.env`, restart the dev server (`npm run dev`).

---

## Removing Mock When Backend Is Ready

### Disable globally (fastest)
Set `VITE_USE_MOCK=false` in `.env`. Done. Mock files remain but are not executed.

### Remove mock for a specific API
1. In `repository.ts`: remove the 2 mock import lines, revert export to `export default createXxxRepository`
2. Delete `mock-repository.ts`
3. Optional: delete `mock-data.ts` (may keep for tests)

**Guarantee:** Real code inside the factory function is NEVER modified when adding/removing mock. Always safe.

---

## Verification Checklist

- [ ] `vue-tsc --noEmit` has no type errors (mock-data matches interface)
- [ ] mock-repository implements all methods from the repository interface
- [ ] Last line of repository.ts is `export default isMockEnabled() ? createMockXxx : createXxx`
- [ ] List endpoints return 8+ items, covering all status enum values
