# Mock API Rules

Rules for generating or updating mock API code in the frontend.

---

## Pre-Requisites

Before writing any mock code, fetch:
1. `mcp__mjdk__get_mock_api_document({ id: "API-XX-XX" })` — specific mock rules
2. `mcp__mjdk__get_mock_api_common()` — common error catalog & standard response shapes

---

## Mandatory: Repository Must Use Mock Data

When implementing any API, the **repository must return mock data** while keeping the real implementation commented out below it. The backend is not ready — all repositories must use the mock function, but the real code must be preserved for easy switching later.

```typescript
// CORRECT — mock active, real implementation commented out below
import { getMockOrganizations } from '@/modules/masters/organizations/get/mock/organizations.mock'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetOrganizationsRequestDTO, GetOrganizationsResponseDTO } from './types'

const createOrganizationsRepository = (): OrganizationsRepository => {
  const client = new BaseHttpClient()

  const getOrganizations = async (
    params: GetOrganizationsRequestDTO
  ): Promise<GetOrganizationsResponseDTO> => {
    // TODO: MOCK
    return getMockOrganizations()

    const response = await client.request<GetOrganizationsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.API_10_01,
      params: buildQueryParams(params)
    })
    return response.data
  }

  return { getOrganizations }
}
```

**Key points:**
- Always create the mock data file first (`{feature}.mock.ts`)
- `// TODO: MOCK` goes above the mock call, then `return getMock...()` immediately after
- The real implementation stays as-is (not commented out) — the early return skips it
- When the backend is ready, simply remove the two mock lines (`// TODO: MOCK` and `return getMock...()`)

---

## Core Rules

### 1. No Mutation of Mock Data

Mock data must be **read-only**. Never mutate arrays, objects, or any shared state.

```typescript
// WRONG - mutates shared array
const items = MOCK_ITEMS
items.push(newItem)

// RIGHT - return new copy
const items = [...MOCK_ITEMS]
```

### 2. Pure Functions Only

Mock data providers must be pure functions with no side effects.

```typescript
// WRONG
let counter = 0
const getMockId = () => `id-${counter++}`

// RIGHT
const getMockData = (id: string): MockItem => ({
  id,
  name: 'Test Item'
})
```

### 3. Match API Response Shape Exactly

Mock responses must mirror the exact API contract from `get_mock_api_document`. Use the standard response shapes from `get_mock_api_common`.

**Success response:**
```typescript
{
  status: 'success',
  code: 200,
  message: 'i18n message',
  data: { /* exact DTO shape */ }
}
```

**Success with pagination:**
```typescript
{
  status: 'success',
  code: 200,
  message: 'i18n message',
  data: { items: [] },
  meta: { page: 1, pageSize: 25, totalItems: 100, totalPages: 4 }
}
```

**Error response:**
```typescript
{
  status: 'error',
  code: 400,
  message: 'Error message in Japanese',
  data: { fields: { fieldName: 'Error message' } }  // optional for validation errors
}
```

### 4. Use Common Error Codes

Reference the common error catalog. Do NOT invent error codes. Standard codes:

| HTTP | Code | Use For |
|------|------|---------|
| 400 | `VALIDATION_ERROR` | Struct binding / format error |
| 400 | `REQUIRED_FIELD` | Required field null/empty |
| 400 | `INVALID_FORMAT` | Wrong format |
| 401 | `UNAUTHORIZED` | JWT missing / expired |
| 403 | `FORBIDDEN` | Valid JWT, insufficient role |
| 404 | `NOT_FOUND` | Resource not found |
| 409 | `STATUS_CONFLICT` | Invalid action for current status |
| 500 | `INTERNAL_ERROR` | Unhandled server error |

### 5. Mock Data Must Be Marked with TODO: MOCK

Every mock API return value must include a `// TODO: MOCK` comment so mock data is easy to find and replace later:

```typescript
const getMockProjectList = (): ProjectListDTO => {
  return { // TODO: MOCK
    items: [
      { id: '1', name: 'Project A' },
      { id: '2', name: 'Project B' }
    ]
  }
}
```

### 6. Dev-Only Labeling

All mock files must be clearly labeled as development-only:

```typescript
/**
 * DEV ONLY -- Mock data for {feature}.
 * REMOVE or tree-shake before production deployment.
 */
```

### 7. API Endpoint Naming — Document Correlation

API URL constants in `API_URLS` must be named to correlate with the API document ID. This makes it easy to trace a URL back to its spec:

```typescript
// In src/common/const/urls.ts
export const API_URLS = {
  API_10_01: 'project/get',
  API_10_02: 'project/create',
  API_11_01: 'user/list',
  // ...
}
```

- The key format is the document ID: `API_XX_XX`
- The value is the actual endpoint path
- Always check `get_mock_api_document` for the correct document ID

### 8. Mock File Location

Place mock files in the module's structure (folder must include the verb from the API spec):
- `src/modules/{module}/{feature}/{verb}/mock/{feature}.mock.ts` — mock data
- `src/modules/{module}/{feature}/{verb}/controller/{feature}.mock.ts` — mock controller (dev bypass)
- `src/modules/{module}/{feature}/{verb}/consts/{feature}.constants.ts` — static constants with mock data

### 9. Mock Login Pattern

For dev/demo login bypasses, follow the existing pattern in `auth/login/controller/login.mock.ts`:
- Export a composable `useMockXxx()`
- Bypass HTTP client entirely
- Set Pinia store + localStorage directly
- Include all role variants for testing

### 10. Mock Signature Must Match Real API

Mock repository methods **must have the exact same function signature** as the real repository methods (same parameters and return type). Additionally, the request payload must be logged to the console for debugging.

```typescript
// WRONG — signature mismatch, no logging
const createMockProjectListRepository = (): ProjectListRepository => ({
  fetchProjects: async () => {
    await mockDelay()
    // TODO: MOCK
    return mockProjectListResponse
  },
})

// RIGHT — same signature as real repository, payload logged
const createMockProjectListRepository = (): ProjectListRepository => ({
  fetchProjects: async (params: ProjectListRequestDTO, signal?: AbortSignal) => {
    console.log('[MOCK] fetchProjects params:', params)
    await mockDelay()
    // TODO: MOCK
    return mockProjectListResponse
  },
})
```

**Key points:**
- Accept all parameters the real method accepts (request DTO, AbortSignal, etc.)
- Log the request payload with `console.log('[MOCK] {methodName} params:', params)` so developers can verify what the UI is sending
- This ensures switching from mock to real implementation requires no caller-side changes

### 11. Field Naming

- Mock data field names must match the **DTO** field names (camelCase as returned by API)
- Entity mapping happens in the repository layer, not in mock data
- Check `get_entity_mapping` if unsure about field name mapping

---

## Checklist Before Committing Mock Code

- [ ] Fetched `get_mock_api_document` for the target API
- [ ] Fetched `get_mock_api_common` for standard shapes
- [ ] Response shape matches API contract exactly
- [ ] No mutation of shared data
- [ ] All functions are pure
- [ ] Error codes come from the common catalog
- [ ] File is labeled DEV ONLY
- [ ] Mock return values have `// TODO: MOCK` comment
- [ ] API_URLS keys match document IDs (e.g. `API_10_01`)
- [ ] Mock method signatures match real repository signatures exactly
- [ ] Request payload is logged with `console.log('[MOCK] ...')`
- [ ] Field names match DTO contract
