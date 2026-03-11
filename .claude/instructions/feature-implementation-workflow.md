# Feature Implementation Workflow

Follow this exact step order when implementing a new feature end-to-end.

---

## Phase 0: Pre-Coding (MANDATORY)

See `mcp-mandatory-precoding.md` — fetch feature context, screen spec, and mock API docs before writing any code.

### Mock Screen Implementation — Source of Truth

When implementing a **mock screen** (a screen that uses mock data instead of a real backend):

- Use **only the mock document** (`get_mock_api_document`) as the single source of truth for data shapes, field names, and behavior.
- If the mock document has **any gaps or conflicts** with other documents (screen spec, feature context, entity mapping), **stop and ask the user** before proceeding. Do NOT guess or reconcile differences on your own.

---

## Phase 1: API Types

**File:** `src/api/{module}/{feature}/{verb}/types.ts`

1. Define request params — input types for repository methods
2. Define response DTOs — mirrors the exact API response shape (the `data` field)
3. These are API-boundary types, not domain types

```typescript
/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface XxxRequestDTO { /* request fields */ }

// ==================== DTOs ====================

export interface XxxResponseDTO { /* exact API response.data shape */ }
```

**Source of truth:** `get_feature_context` response contract section.

---

## Phase 2: Repository

**File:** `src/api/{module}/{feature}/{verb}/repository.ts`

1. Import `BaseHttpClient`, `HttpMethod`, `API_URLS`
2. Define the repository interface in the same file
3. Instantiate `client` once inside the factory function
4. Build request objects inline: `client.request<XxxDTO>({ method, path, data/params })`
5. **Return DTOs directly** — no domain mapping here
6. Let HttpErrors bubble up — do NOT catch here
7. Export as `default` factory: `export default createXxxRepository`

```typescript
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { XxxRequestDTO, XxxResponseDTO } from './types'

export interface XxxRepository {
  doSomething: (params: XxxRequestDTO) => Promise<XxxResponseDTO>
}

const createXxxRepository = (): XxxRepository => {
  const client = new BaseHttpClient()

  const doSomething = async (params: XxxRequestDTO): Promise<XxxResponseDTO> => {
    const response = await client.request<XxxResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.XXX,
      data: params
    })
    return response.data
  }

  return { doSomething }
}
export default createXxxRepository
```

For GET requests, use `params` instead of `data`:

```typescript
const response = await client.request<XxxResponseDTO>({
  method: HttpMethod.GET,
  path: API_URLS.XXX,
  params: buildQueryParams(params)  // helper function or inline
})
```

---

## Phase 3: Entities (Domain Result Types)

**File:** `src/modules/{module}/{feature}/{verb}/entities/entities.ts`

1. Define domain result types used by the usecase and controller
2. Reference shared entities from `@/common/entities/` when applicable
3. Do NOT put DTOs or request params here — those belong in `src/api/.../types.ts`

```typescript
import type { User } from '@/common/entities/user.entities'
import type { AuthToken } from '@/common/entities/auth.entities'

export interface XxxResult {
  user: User
  auth: AuthToken
}
```

---

## Phase 4: Use Case

**File:** `src/modules/{module}/{feature}/{verb}/usecases/{feature}.usecase.ts`

1. Inject repository as parameter — never instantiate it here
2. Implement `UseCase<Input, Output>` interface
3. **Map DTO to domain entities** — explicit field-by-field mapping
4. **FORBIDDEN:** Pinia, localStorage, Vue Router, any Vue/browser API
5. If no business logic exists, still map DTO to domain and delegate to repo
6. Export as `default` factory: `export default createXxxUseCase`

```typescript
import type { UseCase } from '@/common/interface/usecase'
import type { XxxRequestDTO, XxxResponseDTO } from '@/api/{module}/{feature}/{verb}/types'
import type { XxxRepository } from '@/api/{module}/{feature}/{verb}/repository'
import type { XxxResult } from '../entities/entities'

function mapToResult(dto: XxxResponseDTO): XxxResult {
  // Explicit field-by-field mapping — never spread raw DTO
  return { /* mapped domain result */ }
}

const createXxxUseCase = (repo: XxxRepository): UseCase<XxxRequestDTO, XxxResult> => {
  const execute = async (params: XxxRequestDTO): Promise<XxxResult> => {
    const dto = await repo.doSomething(params)
    return mapToResult(dto)
  }
  return { execute }
}
export default createXxxUseCase
```

---

## Phase 5: Validation (if forms exist)

**File:** `src/modules/{module}/{feature}/{verb}/validation/{feature}.validation.ts`

1. Pure functions only — no Vue reactivity, no side effects
2. Each function validates a single field, returns `string | null`
3. Export a combined `validateXxxForm(...)` that runs all validators

```typescript
export const validateField = (value: string): string | null => {
  if (!value) return 'Field is required.'
  return null
}

export const validateXxxForm = (...args): string | null => {
  const errors = [validateField(args[0])].filter(Boolean)
  return errors.length > 0 ? errors.join(' ') : null
}
```

---

## Phase 6: Controller

**File:** `src/modules/{module}/{feature}/{verb}/controller/controller.ts`

1. Export a composable: `export const useXxxController = () => { ... }`
2. Wire dependencies inside composable body: `repository → usecase`
3. Import repository from `@/api/{module}/{feature}/repository`
4. Manage reactive state: `form`, `isLoading`, `errorMessage`, `validationMessage`
5. Call validation before API calls
6. Side effects order: **store update → localStorage → router.push**
7. Use `isHttpError(err)` in catch blocks
8. Always reset `isLoading` in `finally` block
9. This is the ONLY layer allowed to use Pinia, localStorage, Vue Router, Vue reactivity

```typescript
import createXxxRepository from '@/api/{module}/{feature}/{verb}/repository'
import createXxxUseCase from '../usecases/{feature}.usecase'

export const useXxxController = () => {
  const router = useRouter()
  const repo = createXxxRepository()
  const useCase = createXxxUseCase(repo)

  const form = ref<XxxParams>({ /* defaults */ })
  const isLoading = ref(false)
  const errorMessage = ref<string | null>(null)
  const validationMessage = ref<string | null>(null)

  const doAction = async (): Promise<void> => {
    errorMessage.value = null
    const validationError = validateXxxForm(form.value)
    if (validationError) { validationMessage.value = validationError; return }
    validationMessage.value = null
    isLoading.value = true
    try {
      const result = await useCase.execute(form.value)
      // 1. store update  2. localStorage  3. router.push
    } catch (err) {
      errorMessage.value = isHttpError(err) ? err.message : 'An error occurred.'
    } finally {
      isLoading.value = false
    }
  }

  return { form, isLoading, errorMessage, validationMessage, doAction }
}
```

---

## Phase 7: View

**File:** `src/modules/{module}/{feature}/{verb}/view/XxxView.vue`

1. Smart component calls controller composable
2. Zero knowledge of repositories, usecases, or HTTP
3. Presentational child components go in `view/components/`
4. Use Vuetify components for UI

```vue
<script setup lang="ts">
import { useXxxController } from '../controller/controller'

const { form, isLoading, errorMessage, doAction } = useXxxController()
</script>
```

---

## Phase 8: Routing

**File:** `src/router/routes/{module}.route.ts` (or `auth.route.ts`, `main.route.ts`)

1. Add route name to `src/common/const/routes.ts` → `ROUTE_NAMES`
2. Add API URL to `src/common/const/urls.ts` → `API_URLS`
3. Lazy-load the view component
4. Set `meta: { requiresAuth, allowedRoles }` as needed

---

## Phase 9: Post-Implementation

1. Verify the feature works
2. Call `mcp__mjdk__mark_frontend_complete({ featureId })` to update status
