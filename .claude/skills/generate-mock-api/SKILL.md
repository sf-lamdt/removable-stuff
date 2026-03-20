---
name: generate-mock-api
description: >
  Generate mock API files (types, mock data, repository, entities, usecase) from an API
  document spec. Fetches the mock API document and common rules from MCP, then generates
  all required files following project mock conventions. Input: API document ID (e.g., API-03-01).
---

# Generate Mock API

Read the **API mock document** and **common mock rules** to generate the complete mock API layer: types, mock data, repository with mock wiring, domain entities, and usecase. The backend is not ready — all repositories must use the mock function, but the real implementation must be preserved for easy switching later.

## Prerequisites

- **mjdk MCP server** available (provides `get_mock_api_document`, `get_mock_api_common`)
- The **SDD or feature context** should be known so the module/feature/verb path can be determined

## Inputs

The user provides:
1. **API document ID** — e.g., `API-03-01` (the API spec to implement)
2. **Module path** (optional) — e.g., `project/list`. If not provided, infer from the API document content

The skill auto-discovers:
- The API contract (request/response shape) from `get_mock_api_document`
- Standard response shapes and error codes from `get_mock_api_common`
- Existing module structure to determine file placement

## Workflow

### 1. Fetch API specs — in parallel

Run both simultaneously:

**a) Fetch the specific API mock document:**

Use `get_mock_api_document` mjdk MCP tool:
- `id`: the API document ID (e.g., `API-03-01`)

This returns the full API contract: HTTP method, endpoint path, request params, response shape, field definitions, error cases.

**b) Fetch common mock rules:**

Use `get_mock_api_common` mjdk MCP tool.

This returns the standard response envelope shapes (success, success with pagination, error), the common error catalog, and shared conventions.

### 2. Read existing module files — in parallel

Scan the codebase to understand existing patterns and avoid conflicts:

**a) Check `src/common/const/urls.ts`** — verify the `API_XX_XX` constant doesn't already exist

**b) Check existing API folder** — look for `src/api/{module}/{feature}/` to see if types or repository already exist

**c) Check existing mock folder** — look for `src/modules/{module}/{feature}/mock/` to see if mock data already exists

**d) Read common infrastructure:**
- `src/common/utils/mock.ts` — mockDelay and isMockEnabled utilities
- `src/common/network/base-http-client.ts` — BaseHttpClient pattern
- `src/common/network/types.ts` — HttpMethod enum

### 3. Parse the API document into specs

From the API mock document, extract:

| Field | Description |
|-------|-------------|
| **API ID** | Document identifier (e.g., `API-03-01`) |
| **HTTP method** | GET, POST, PUT, DELETE, PATCH |
| **Endpoint path** | URL path (e.g., `/projects`, `/projects/:id`) |
| **Request DTO** | Request parameters / body with field names, types, and required/optional |
| **Response DTO** | Response data shape with field names and types |
| **Pagination** | Whether response includes `meta` pagination object |
| **Error cases** | Specific error scenarios and their codes |
| **Description** | API purpose in Japanese and English |

### 4. Generate the types file

Generate at `src/api/{module}/{feature}/types.ts` (or `src/api/{module}/{feature}/{verb}/types.ts` for sub-features).

```typescript
/**
 * TYPES — {API-ID} {API Description}
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types (snake_case, matching API contract)
 */

// ==================== Request Params ====================

export interface {Feature}RequestDTO {
  // Fields from API document — snake_case matching API contract
  field_name?: type  // optional params use ?
  field_name: type   // required params are non-optional
}

// ==================== Response DTOs ====================

export interface {Feature}ItemDTO {
  // Fields from API document — snake_case matching API contract
  field_name: type
}

// Include meta DTO if paginated
export interface {Feature}MetaDTO {
  page: number
  page_size: number
  total_items: number
  total_pages: number
}

export interface {Feature}ResponseDTO {
  items: {Feature}ItemDTO[]  // for list endpoints
  meta: {Feature}MetaDTO     // if paginated
  // OR direct data shape for non-list endpoints
}
```

**Key rules:**
- Field names are **snake_case** matching the API contract exactly
- Check `get_entity_mapping` if unsure about field name mapping
- Request DTOs: optional filter/search params use `?`, required params are non-optional
- Response DTOs: all fields from the API document, typed accurately
- Paginated responses include a separate `MetaDTO` interface

### 5. Generate the mock data file

Generate at `src/modules/{module}/{feature}/mock/{feature}.mock.ts`.

#### For GET list endpoints (with pagination):

```typescript
/**
 * DEV ONLY -- Mock data for {API-ID} {API Description}.
 * REMOVE or tree-shake before production deployment.
 */

import type { {Feature}ItemDTO, {Feature}ResponseDTO } from '@/api/{module}/{feature}/types'

const MOCK_{FEATURE}_ITEMS: {Feature}ItemDTO[] = [ // TODO: MOCK
  {
    // 3-5 realistic items with Japanese content
    // All fields from the DTO, realistic values
  },
]

export const getMock{Feature} = (): {Feature}ResponseDTO => {
  return { // TODO: MOCK
    items: [...MOCK_{FEATURE}_ITEMS],
    meta: {
      page: 1,
      page_size: 25,
      total_items: MOCK_{FEATURE}_ITEMS.length,
      total_pages: 1,
    },
  }
}
```

#### For GET single-item endpoints:

```typescript
/**
 * DEV ONLY -- Mock data for {API-ID} {API Description}.
 * REMOVE or tree-shake before production deployment.
 */

import type { {Feature}ResponseDTO } from '@/api/{module}/{feature}/types'

const MOCK_{FEATURE}: {Feature}ResponseDTO = { // TODO: MOCK
  // All fields from the response DTO
}

export const getMock{Feature} = (): {Feature}ResponseDTO => {
  return { ...MOCK_{FEATURE} } // TODO: MOCK
}
```

#### For POST/PUT/PATCH mutation endpoints:

```typescript
/**
 * DEV ONLY -- Mock data for {API-ID} {API Description}.
 * REMOVE or tree-shake before production deployment.
 */

import type { {Feature}RequestDTO, {Feature}ResponseDTO } from '@/api/{module}/{feature}/types'
import { mockDelay } from '@/common/utils/mock'

const MOCK_{FEATURE}_RESPONSE: {Feature}ResponseDTO = { // TODO: MOCK
  // Response fields matching API contract
}

export interface {Feature}MockRepository {
  {methodName}: (
    params: {Feature}RequestDTO,
    signal?: AbortSignal,
  ) => Promise<{Feature}ResponseDTO>
}

export const createMock{Feature}Repository = (): {Feature}MockRepository => ({
  {methodName}: async (
    params: {Feature}RequestDTO,
    signal?: AbortSignal,
  ): Promise<{Feature}ResponseDTO> => {
    console.log('[MOCK] {methodName} params:', params)
    await mockDelay()
    // TODO: MOCK
    return { ...MOCK_{FEATURE}_RESPONSE }
  },
})
```

#### For DELETE endpoints (void response):

```typescript
/**
 * DEV ONLY -- Mock data for {API-ID} {API Description}.
 * REMOVE or tree-shake before production deployment.
 */

import { mockDelay } from '@/common/utils/mock'

export interface {Feature}MockRepository {
  {methodName}: (
    id: string,
    signal?: AbortSignal,
  ) => Promise<void>
}

export const createMock{Feature}Repository = (): {Feature}MockRepository => ({
  {methodName}: async (
    id: string,
    signal?: AbortSignal,
  ): Promise<void> => {
    console.log('[MOCK] {methodName} id:', id)
    await mockDelay()
    // TODO: MOCK
    return
  },
})
```

**Mock data rules:**
- No mutation of shared data — always return new copies (`[...array]`, `{ ...object }`)
- All functions are pure — no side effects, no shared counters
- 3-5 realistic mock items with Japanese content for list endpoints
- Field values must be realistic and consistent (dates, IDs, status values)
- `// TODO: MOCK` comment on every mock data constant and return value
- `DEV ONLY` file header on every mock file
- Mock method signatures must **exactly match** the real repository method signatures
- Request payload must be logged with `console.log('[MOCK] {methodName} params:', params)`
- Use `mockDelay()` from `@/common/utils/mock` for mutation/delete endpoints

### 6. Generate the repository file

Generate at `src/api/{module}/{feature}/repository.ts` (or `src/api/{module}/{feature}/{verb}/repository.ts`).

#### For GET list endpoints:

```typescript
/**
 * REPOSITORY — {API-ID} {API Description}
 *
 * {HTTP_METHOD} {endpoint_path}
 * Returns raw DTOs from API. UseCase handles domain mapping.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { {Feature}RequestDTO, {Feature}ResponseDTO } from './types'
import { getMock{Feature} } from '@/modules/{module}/{feature}/mock/{feature}.mock'

function buildQueryParams(params: {Feature}RequestDTO): Record<string, string> {
  const query: Record<string, string> = {}

  // Map each optional param
  if (params.field_name) query.field_name = params.field_name
  if (params.page) query.page = params.page.toString()
  if (params.limit) query.limit = params.limit.toString()
  // ... all params from request DTO

  return query
}

export interface {Feature}Repository {
  {methodName}: (
    params: {Feature}RequestDTO,
    signal?: AbortSignal,
  ) => Promise<{Feature}ResponseDTO>
}

const create{Feature}Repository = (): {Feature}Repository => {
  const client = new BaseHttpClient()

  const {methodName} = async (
    params: {Feature}RequestDTO,
    signal?: AbortSignal,
  ): Promise<{Feature}ResponseDTO> => {
    // TODO: MOCK
    console.log('[MOCK] {methodName} params:', params)
    return getMock{Feature}()

    const response = await client.request<{Feature}ResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.{API_URL_KEY},
      params: buildQueryParams(params),
      signal,
    })

    return response.data
  }

  return { {methodName} }
}

export default create{Feature}Repository
```

#### For POST/PUT/PATCH mutation endpoints:

```typescript
/**
 * REPOSITORY — {API-ID} {API Description}
 *
 * {HTTP_METHOD} {endpoint_path}
 * Returns raw DTOs from API. UseCase handles domain mapping.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { {Feature}RequestDTO, {Feature}ResponseDTO } from './types'
import { createMock{Feature}Repository } from '@/modules/{module}/{feature}/mock/{feature}.mock'

export interface {Feature}Repository {
  {methodName}: (
    params: {Feature}RequestDTO,
    signal?: AbortSignal,
  ) => Promise<{Feature}ResponseDTO>
}

const create{Feature}Repository = (): {Feature}Repository => {
  const client = new BaseHttpClient()
  const mockRepo = createMock{Feature}Repository()

  const {methodName} = async (
    params: {Feature}RequestDTO,
    signal?: AbortSignal,
  ): Promise<{Feature}ResponseDTO> => {
    // TODO: MOCK
    return mockRepo.{methodName}(params, signal)

    const response = await client.request<{Feature}ResponseDTO>({
      method: HttpMethod.{METHOD},
      path: API_URLS.{API_URL_KEY},
      data: params,
      signal,
    })

    return response.data
  }

  return { {methodName} }
}

export default create{Feature}Repository
```

#### For DELETE endpoints:

```typescript
/**
 * REPOSITORY — {API-ID} {API Description}
 *
 * DELETE {endpoint_path}
 * Returns 204 No Content.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { createMock{Feature}Repository } from '@/modules/{module}/{feature}/mock/{feature}.mock'

export interface {Feature}Repository {
  {methodName}: (
    id: string,
    signal?: AbortSignal,
  ) => Promise<void>
}

const create{Feature}Repository = (): {Feature}Repository => {
  const client = new BaseHttpClient()
  const mockRepo = createMock{Feature}Repository()

  const {methodName} = async (
    id: string,
    signal?: AbortSignal,
  ): Promise<void> => {
    // TODO: MOCK
    return mockRepo.{methodName}(id, signal)

    await client.request<void>({
      method: HttpMethod.DELETE,
      path: API_URLS.{API_URL_KEY}.replace(':id', id),
      signal,
    })
  }

  return { {methodName} }
}

export default create{Feature}Repository
```

**Repository rules:**
- `// TODO: MOCK` goes above the mock call, then `return getMock...()` or `return mockRepo.{method}(...)` immediately after
- The real implementation stays as-is below (not commented out) — the early return skips it
- When backend is ready, simply remove the two mock lines (`// TODO: MOCK` and `return ...`)
- For GET list endpoints: import the mock data function directly
- For mutation/delete endpoints: import and instantiate the mock repository
- Mock method signatures **must exactly match** real repository method signatures (same params and return type)
- Log request payload with `console.log('[MOCK] {methodName} params:', params)` — for GET endpoints this goes in the repository, for mutation endpoints this goes in the mock repository

### 7. Generate the entities file

Generate at `src/modules/{module}/{feature}/entities/entities.ts`.

The entities file defines **domain interfaces** consumed by the controller store. The usecase maps DTOs to these entities. **Critical: field names must remain in snake_case — identical to the DTO field names.** The usecase does NOT change casing or rename fields. The entity is a semantic boundary, not a transformation layer.

#### For list endpoints:

```typescript
/**
 * ENTITIES — {API-ID} {API Description}
 *
 * Domain entities consumed by the controller store.
 * Field names are identical to DTO (snake_case) — the usecase does NOT
 * rename or change casing. The entity boundary is semantic, not syntactic.
 */

// ==================== Domain Entity ====================

export interface {Feature}Item {
  // Same fields as {Feature}ItemDTO — same names, same types
  field_name: type
}

// ==================== Use Case Input / Output ====================

export interface {UseCaseName}Input {
  page: number
  limit: number
  sort_by: string
  sort_order: 'asc' | 'desc'
  // Filter fields matching request DTO
  q?: string
  field_name?: type
}

export interface {UseCaseName}Output {
  items: {Feature}Item[]
  pagination: {
    page: number
    page_size: number
    total_items: number
    total_pages: number
  }
}
```

#### For single-item endpoints:

```typescript
/**
 * ENTITIES — {API-ID} {API Description}
 *
 * Domain entities consumed by the controller store.
 * Field names are identical to DTO (snake_case) — the usecase does NOT
 * rename or change casing. The entity boundary is semantic, not syntactic.
 */

// ==================== Domain Entity ====================

export interface {Feature}Detail {
  // Same fields as {Feature}ResponseDTO — same names, same types
  field_name: type
}

// ==================== Use Case Input / Output ====================

export interface {UseCaseName}Input {
  id: string
}

export interface {UseCaseName}Output {
  // The domain entity directly
  data: {Feature}Detail
}
```

#### For mutation endpoints (POST/PUT/PATCH):

```typescript
/**
 * ENTITIES — {API-ID} {API Description}
 *
 * Domain entities consumed by the controller store.
 * Field names are identical to DTO (snake_case) — the usecase does NOT
 * rename or change casing. The entity boundary is semantic, not syntactic.
 */

// ==================== Domain Entity ====================

export interface {Feature}Result {
  // Same fields as {Feature}ResponseDTO — same names, same types
  field_name: type
}

// ==================== Use Case Input / Output ====================

export interface {UseCaseName}Input {
  // Fields matching the request body — same names as request DTO
  field_name: type
}

export interface {UseCaseName}Output {
  data: {Feature}Result
}
```

#### For DELETE endpoints:

```typescript
/**
 * ENTITIES — {API-ID} {API Description}
 *
 * Domain entities consumed by the controller store.
 * Field names are identical to DTO (snake_case) — the usecase does NOT
 * rename or change casing. The entity boundary is semantic, not syntactic.
 */

// ==================== Use Case Input / Output ====================

export interface {UseCaseName}Input {
  id: string
}
```

**Entity rules:**
- **⚠️ OVERRIDE: API response integrity takes priority over project coding conventions.** Entity field names, types, and structure MUST exactly match the API response DTO. If the project coding convention says camelCase but the API returns snake_case, the Entity uses snake_case. The API contract is the single source of truth — never transform, rename, or restructure fields to satisfy a coding style.
- **Field names are identical to the DTO** — snake_case, no renaming, no camelCase conversion
- The entity is a semantic boundary separating the API layer from the domain layer, but does NOT transform field names
- Use Case Input/Output interfaces define what the controller sends/receives
- Input fields for filters/search match the request DTO field names exactly
- Pagination output fields match the meta DTO field names exactly (`page`, `page_size`, `total_items`, `total_pages`)

### 8. Generate the usecase file

Generate at `src/modules/{module}/{feature}/usecases/{feature}.usecase.ts`.

The usecase maps DTOs to domain entities. **Critical: the usecase must NOT change anything about the API response — no field renaming, no case conversion.** The mapping is a direct passthrough that preserves the exact same field names.

#### For GET list endpoints:

```typescript
/**
 * USE CASE — {API Description} ({API-ID} {HTTP_METHOD} {endpoint_path})
 *
 * Maps API DTOs to domain entities.
 * Field names are preserved as-is (snake_case) — no case conversion.
 * Called by controller for page load, search, sort, pagination, refresh.
 */

import type { UseCase } from '@/common/interface/usecase'
import type { {Feature}Repository } from '@/api/{module}/{feature}/repository'
import type {
  {UseCaseName}Input,
  {UseCaseName}Output,
  {Feature}Item,
} from '../entities/entities'
import type { {Feature}ItemDTO, {Feature}RequestDTO } from '@/api/{module}/{feature}/types'

// ==================== DTO → Entity Mapper ====================

function map{Feature}Item(dto: {Feature}ItemDTO): {Feature}Item {
  return {
    // Direct passthrough — same field names, no case conversion
    field_name: dto.field_name,
    // ... all fields from DTO
  }
}

// ==================== Input → Request DTO Mapper ====================

function mapToRequestDTO(input: {UseCaseName}Input): {Feature}RequestDTO {
  return {
    // Direct passthrough — same field names
    page: input.page,
    limit: input.limit,
    sort_by: input.sort_by,
    sort_order: input.sort_order,
    q: input.q,
    field_name: input.field_name,
    // ... all filter fields
  }
}

// ==================== Use Case Factory ====================

const create{UseCaseName}UseCase = (
  repository: {Feature}Repository,
): UseCase<{UseCaseName}Input, {UseCaseName}Output> => {
  const execute = async (
    params: {UseCaseName}Input,
    signal?: AbortSignal,
  ): Promise<{UseCaseName}Output> => {
    const requestDTO = mapToRequestDTO(params)
    const response = await repository.{repositoryMethod}(requestDTO, signal)

    return {
      items: response.items.map(map{Feature}Item),
      pagination: {
        page: response.meta.page,
        page_size: response.meta.page_size,
        total_items: response.meta.total_items,
        total_pages: response.meta.total_pages,
      },
    }
  }

  return { execute }
}

export default create{UseCaseName}UseCase
```

#### For mutation endpoints (POST/PUT/PATCH):

```typescript
/**
 * USE CASE — {API Description} ({API-ID} {HTTP_METHOD} {endpoint_path})
 *
 * Maps API DTOs to domain entities.
 * Field names are preserved as-is (snake_case) — no case conversion.
 */

import type { UseCase } from '@/common/interface/usecase'
import type { {Feature}Repository } from '@/api/{module}/{feature}/repository'
import type {
  {UseCaseName}Input,
  {UseCaseName}Output,
} from '../entities/entities'
import type { {Feature}RequestDTO } from '@/api/{module}/{feature}/types'

// ==================== Input → Request DTO Mapper ====================

function mapToRequestDTO(input: {UseCaseName}Input): {Feature}RequestDTO {
  return {
    // Direct passthrough — same field names
    field_name: input.field_name,
  }
}

// ==================== Use Case Factory ====================

const create{UseCaseName}UseCase = (
  repository: {Feature}Repository,
): UseCase<{UseCaseName}Input, {UseCaseName}Output> => {
  const execute = async (
    params: {UseCaseName}Input,
    signal?: AbortSignal,
  ): Promise<{UseCaseName}Output> => {
    const requestDTO = mapToRequestDTO(params)
    const response = await repository.{repositoryMethod}(requestDTO, signal)

    return {
      data: { ...response },
    }
  }

  return { execute }
}

export default create{UseCaseName}UseCase
```

#### For DELETE endpoints:

```typescript
/**
 * USE CASE — {API Description} ({API-ID} DELETE {endpoint_path})
 *
 * Calls repository to delete a resource. No response mapping needed.
 */

import type { UseCase } from '@/common/interface/usecase'
import type { {Feature}Repository } from '@/api/{module}/{feature}/repository'
import type { {UseCaseName}Input } from '../entities/entities'

// ==================== Use Case Factory ====================

const create{UseCaseName}UseCase = (
  repository: {Feature}Repository,
): UseCase<{UseCaseName}Input, void> => {
  const execute = async (
    params: {UseCaseName}Input,
    signal?: AbortSignal,
  ): Promise<void> => {
    await repository.{repositoryMethod}(params.id, signal)
  }

  return { execute }
}

export default create{UseCaseName}UseCase
```

**Usecase rules:**
- **No case conversion** — field names in the mapper are identical on both sides (`dto.field_name` → `field_name: dto.field_name`)
- The mapper exists as a semantic boundary: the controller depends on entities, not DTOs
- Implements the `UseCase<S, T>` interface from `@/common/interface/usecase`
- Factory function pattern — accepts repository as dependency injection
- Input → RequestDTO mapper: direct field passthrough
- DTO → Entity mapper: direct field passthrough
- Pagination meta fields are passed through as-is (`page`, `page_size`, `total_items`, `total_pages`)

### 9. Add API URL constant

Add the API URL constant to `src/common/const/urls.ts`:

```typescript
API_XX_XX: '{endpoint_path}',
```

**Rules:**
- The key format is the document ID with underscores: `API_XX_XX`
- The value is the actual endpoint path from the API document
- Place it in the correct phase section (Phase 0: Auth, Phase 1: Project CRUD, etc.)
- Check for duplicates — if the key already exists, verify the path matches

### 10. Present summary to the user

```
## Mock API Generated: {API-ID} — {API Description}

**Date:** {today's date}
**API:** {API-ID} — {HTTP_METHOD} {endpoint_path}

### Files Created / Updated

| # | File | Description |
|---|------|-------------|
| 1 | `src/api/{path}/types.ts` | Request/Response DTO interfaces |
| 2 | `src/modules/{module}/{feature}/mock/{feature}.mock.ts` | Mock data + mock repository |
| 3 | `src/api/{path}/repository.ts` | Repository with mock wiring |
| 4 | `src/modules/{module}/{feature}/entities/entities.ts` | Domain entity interfaces (snake_case) |
| 5 | `src/modules/{module}/{feature}/usecases/{feature}.usecase.ts` | UseCase (DTO → entity passthrough) |
| 6 | `src/common/const/urls.ts` | Added `API_XX_XX` URL constant |

### API Contract

| Field | Value |
|-------|-------|
| Method | {HTTP_METHOD} |
| Path | {endpoint_path} |
| Request | {RequestDTO name} |
| Response | {ResponseDTO name} |
| Paginated | Yes/No |

### Entity Mapping (DTO → Entity)

| DTO field (snake_case) | Entity field (snake_case) | Type |
|------------------------|---------------------------|------|
| field_name | field_name | type |
| ... | ... | ... |

*Note: Fields are passed through as-is — no case conversion.*

### Mock Data

| # | Item | Key fields |
|---|------|------------|
| 1 | {brief description} | {key identifying fields} |
| 2 | ... | ... |

### Error Cases Covered

| HTTP | Code | Scenario |
|------|------|----------|
| 400 | VALIDATION_ERROR | {description} |
| ... | ... | ... |

### Next Steps

1. Wire to controller store
2. Connect controller to view via `storeToRefs()`
```

## Rules

### Response shape rules
- Mock responses must mirror the **exact API contract** from `get_mock_api_document`
- Use standard response shapes from `get_mock_api_common`
- Success: `{ status: 'success', code: 200, message: 'i18n message', data: { ... } }`
- Success with pagination: `{ status: 'success', code: 200, message: '...', data: { items: [] }, meta: { page, pageSize, totalItems, totalPages } }`
- Error: `{ status: 'error', code: 400, message: 'Error message in Japanese', data: { fields: { fieldName: 'Error message' } } }`

### Data integrity rules
- **No mutation of shared data** — always return new copies (`[...array]`, `{ ...object }`)
- **Pure functions only** — no side effects, no shared mutable state, no counters
- **Realistic mock data** — use Japanese content, realistic dates, proper ID formats
- **3-5 items minimum** for list endpoints to test pagination and variety
- **Field names must match DTO** (snake_case as returned by API) — entity mapping happens in the usecase, not in mock data

### Labeling rules
- `// TODO: MOCK` on every mock data constant and every mock return value
- `DEV ONLY` file header on every mock file
- `[MOCK]` prefix on every `console.log` in mock code

### Error code rules
- Reference the common error catalog from `get_mock_api_common` — do NOT invent error codes
- Standard codes: `VALIDATION_ERROR` (400), `REQUIRED_FIELD` (400), `INVALID_FORMAT` (400), `UNAUTHORIZED` (401), `FORBIDDEN` (403), `NOT_FOUND` (404), `STATUS_CONFLICT` (409), `INTERNAL_ERROR` (500)

### Signature matching rules
- Mock repository methods must have the **exact same function signature** as real repository methods
- Accept all parameters the real method accepts (request DTO, AbortSignal, etc.)
- This ensures switching from mock to real implementation requires no caller-side changes

### URL constant rules
- API URL constants in `API_URLS` must be named to correlate with the API document ID
- Key format: `API_XX_XX` (document ID with underscores)
- Value: actual endpoint path from the API document

### File location rules
- Types: `src/api/{module}/{feature}/types.ts` or `src/api/{module}/{feature}/{verb}/types.ts`
- Mock data: `src/modules/{module}/{feature}/mock/{feature}.mock.ts` — always inside the module's `mock/` folder (no verb subfolder)
- Repository: `src/api/{module}/{feature}/repository.ts` or `src/api/{module}/{feature}/{verb}/repository.ts`
- Entities: `src/modules/{module}/{feature}/entities/entities.ts`
- Usecase: `src/modules/{module}/{feature}/usecases/{feature}.usecase.ts`
- The verb folder in `src/api/` (get, list, create, delete, copy, export) must match the API operation

### Usecase mapping rules
- **⚠️ OVERRIDE: API response integrity takes priority over project coding conventions.** The usecase MUST preserve the exact field names, types, and nesting from the API response when mapping DTO → Entity. No renaming, no case conversion, no restructuring — even if it conflicts with project style guides (e.g., camelCase convention). The API contract is the single source of truth.
- **No case conversion** — the usecase does NOT convert snake_case to camelCase or vice versa
- Entity field names are **identical** to DTO field names
- The mapper is a semantic boundary, not a transformation layer
- Input → RequestDTO: direct passthrough of field names
- DTO → Entity: direct passthrough of field names
- Pagination meta fields pass through as-is: `page`, `page_size`, `total_items`, `total_pages`
- Implements `UseCase<S, T>` from `@/common/interface/usecase`
- Factory function pattern — accepts repository via dependency injection
