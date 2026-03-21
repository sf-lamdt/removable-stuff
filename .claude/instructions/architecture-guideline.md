# Architecture Guideline

Rules for creating, editing, or reviewing any code in this project.

---

## Tech Stack

- **Vue 3** + **TypeScript** + **Vite**
- **Pinia** for global state management
- **Vuetify** for UI components
- **Axios** for HTTP (wrapped by `BaseHttpClient`)
- **Vue Router** with lazy-loaded routes
- **SCSS/Sass** for styling

---

## Project Structure Overview

The codebase is split into two main areas:

```
src/
  api/                     # API layer (repositories + types)
    {module}/{feature}/{verb}/
      repository.ts        # Repository factory + interface
      types.ts             # Request params + Response DTOs
  modules/                 # Feature modules (UI + business logic)
    {module}/{feature}/{verb}/
      controller/
        controller.ts      # useXxxController() composable
      entities/
        entities.ts        # Domain result types
      usecases/
        {feature}.usecase.ts
      validation/          # (if forms exist)
        {feature}.validation.ts
      view/
        XxxView.vue        # Smart component
        components/        # Presentational components
      mock/                # (if mock data needed)
        {feature}.mock.ts
      controller/          # (if mock controller needed)
        {feature}.mock.ts
      consts/              # (if constants needed)
        {feature}.constants.ts
      helpers/             # (if module-specific helpers needed)
        {feature}.helpers.ts
      services/            # (if domain services needed)
        {feature}.service.ts
```

Only create folders/files that are needed. Do not create empty folders.

### Verb-Suffix Folder Rule

Both `src/api/` and `src/modules/` folder paths **must end with a verb** taken from the API spec. This makes every folder map directly to a specific API operation.

| Pattern | Example |
|---------|---------|
| `src/api/{module}/{feature}/{verb}/` | `src/api/masters/organizations/get/` |
| `src/modules/{module}/{feature}/{verb}/` | `src/modules/masters/organizations/get/` |

- The `{verb}` comes from the API spec method/action (e.g., `get`, `create`, `update`, `delete`, `list`, `search`)
- Check the API document (`get_mock_api_document` or `get_feature_context`) for the correct verb
- **WRONG:** `src/api/masters/organizations/` (missing verb)
- **RIGHT:** `src/api/masters/organizations/get/` (verb from API spec)

---

## Layer Rules (Dependency Flow)

```
View → Controller → UseCase → Repository (src/api/) → BaseHttpClient
                       ↕
              DTO → Domain mapping in UseCase
```

### View Layer
- Vue components (`.vue` files)
- Calls controller composable only
- Zero knowledge of repositories, usecases, HTTP, or business logic
- Split into: **Smart** (connected to controller) and **Presentational** (props/events only)

### Controller Layer
- Vue composable: `useXxxController()`
- Wires dependencies: `repository → usecase`
- Manages reactive state: `ref()`, `reactive()`
- **ONLY layer** allowed to use:
  - Pinia stores (`useXxxStore`)
  - `localStorage` / `sessionStorage`
  - Vue Router (`useRouter`)
  - Vue reactivity APIs
- Side effects order: **store → localStorage → router.push**

### UseCase Layer
- Pure business logic orchestration
- Receives repository via dependency injection (parameter)
- Implements `UseCase<S, T>` interface from `@/common/interface/usecase`
- **Maps DTO to domain entities** — explicit field-by-field mapping, never spread raw DTO
- **FORBIDDEN:** Pinia, localStorage, Vue Router, any Vue/browser API
- Even if no business logic exists, keep this layer (delegate to repo + map)

### Repository Layer (`src/api/`)
- Data access abstraction — lives in `src/api/{module}/{feature}/{verb}/`
- Calls `BaseHttpClient` directly — do NOT subclass it
- **Returns DTOs directly** — no domain mapping here
- Builds request objects inline: `client.request<XxxDTO>({ method, path, data/params })`
- Interface is co-located in the same `repository.ts` file
- Let HttpErrors bubble up — do NOT catch here

### Types (`src/api/.../types.ts`)
- Contains **request params** (input to repository) and **response DTOs** (raw API shape)
- These are API-boundary types, not domain types
- Imported by repository and usecase only

### Entities Layer (`src/modules/.../entities/`)
- **Domain result types** only (e.g., `LoginResult`)
- References shared entities from `@/common/entities/` when applicable
- Does NOT contain DTOs or request params — those live in `src/api/.../types.ts`

---

## Naming Conventions

### Files
| Type | Location | Pattern |
|------|----------|---------|
| Repository | `src/api/{module}/{feature}/{verb}/` | `repository.ts` |
| API Types | `src/api/{module}/{feature}/{verb}/` | `types.ts` |
| Controller | `src/modules/.../controller/` | `controller.ts` |
| Entities | `src/modules/.../entities/` | `entities.ts` |
| UseCase | `src/modules/.../usecases/` | `{feature}.usecase.ts` |
| Validation | `src/modules/.../validation/` | `{feature}.validation.ts` |
| Constants | `src/modules/.../consts/` | `{feature}.constants.ts` |
| Mock | `src/modules/.../mock/` | `{feature}.mock.ts` |
| View | `src/modules/.../view/` | `{Feature}View.vue` |
| Component | `src/modules/.../view/components/` | `{Feature}.vue` (PascalCase) |
| Composable | `src/common/composables/` | `use{Feature}.ts` |

### Variables & Functions
- `camelCase` — variables, functions, methods
- `PascalCase` — classes, interfaces, types, Vue components
- `UPPER_SNAKE_CASE` — constants

### Route Names
- Modern: `SC_XX_XX` (e.g., `SC_03_01`)
- Legacy aliases: `UI_0XX` (e.g., `UI_010`) — still used in codebase
- Defined in `src/common/const/routes.ts` → `ROUTE_NAMES`

---

## Shared Infrastructure

### Key Files
| File | Purpose |
|------|---------|
| `src/common/network/base-http-client.ts` | HTTP client (wraps Axios, unwraps API envelope) |
| `src/common/network/types.ts` | `HttpMethod`, `HttpRequest`, `HttpResponse`, `HttpError` |
| `src/config/api.ts` | Axios instance (baseURL, interceptors, auth header) |
| `src/common/const/constants.ts` | `STORAGE_KEYS`, `ROLES`, `ROLE_CODES` |
| `src/common/const/urls.ts` | `API_URLS` object |
| `src/common/const/routes.ts` | `ROUTE_NAMES` object |
| `src/common/interface/usecase.ts` | `UseCase<S, T>` interface |
| `src/common/entities/user.entities.ts` | `User` interface |
| `src/common/entities/auth.entities.ts` | `AuthToken` interface |
| `src/stores/user.ts` | Pinia user store |

### API Envelope
The backend wraps all responses in:
```json
{ "success": boolean, "data": T, "error?": string }
```
`BaseHttpClient` unwraps this automatically. Repository receives `data` directly.

### Error Handling
- `BaseHttpClient` normalizes errors to `HttpError { message, status?, raw }`
- Use `isHttpError(err)` type guard in controller catch blocks
- Import from `@/common/network/base-http-client`

### Adding New URLs/Routes
- Add API URL to `src/common/const/urls.ts` → `API_URLS`
- Add route name to `src/common/const/routes.ts` → `ROUTE_NAMES`

---

## Factory Pattern

Repositories and usecases use the **factory function** pattern (not classes):

```typescript
// Repository (src/api/{module}/{feature}/{verb}/repository.ts)
export interface XxxRepository {
  doThing: (params: XxxRequestDTO) => Promise<XxxResponseDTO>
}

const createXxxRepository = (): XxxRepository => {
  const client = new BaseHttpClient()

  const doThing = async (params: XxxRequestDTO): Promise<XxxResponseDTO> => {
    const response = await client.request<XxxResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.XXX,
      data: params
    })
    return response.data
  }

  return { doThing }
}
export default createXxxRepository

// UseCase (src/modules/{module}/{feature}/usecases/{feature}.usecase.ts)
const createXxxUseCase = (repo: XxxRepository): UseCase<Params, Result> => {
  const execute = async (params: Params): Promise<Result> => {
    const dto = await repo.doThing(params)
    // Map DTO to domain entity — explicit field mapping
    return { /* mapped domain result */ }
  }
  return { execute }
}
export default createXxxUseCase
```

---

## Routing

- Routes defined in `src/router/routes/{module}.route.ts`
- Auth routes in `src/router/auth.route.ts`
- Main routes wrapped in `MainLayout` via `src/router/main.route.ts`
- Lazy-load components: `() => import('@/modules/...')`
- Auth guard via `meta: { requiresAuth: true, allowedRoles: [ROLES.XXX] }`

---

## Do NOT

### Layer & Architecture
- Do NOT subclass `BaseHttpClient` per module
- Do NOT map DTOs in the repository — repository returns raw DTOs, usecase maps them
- Do NOT use Pinia/localStorage/Router outside the controller layer
- Do NOT put repository or API types inside `src/modules/` — they belong in `src/api/`
- Do NOT put domain result types in `src/api/` — they belong in `src/modules/.../entities/`
- Do NOT hardcode API URLs — use `API_URLS` constant
- Do NOT hardcode route names — use `ROUTE_NAMES` constant
- Do NOT skip the usecase layer even if it's a passthrough
- Do NOT catch errors in the repository layer
- Do NOT create a `network/` folder — build request objects inline in the repository

### Layout & Component Architecture
- Do NOT import feature module components into layout shell (`src/common/layouts/`). Create a common components to import, if required.
- Do NOT put `import type` at the bottom of files — type imports must be at the top with other imports
- Do NOT define types shared across ≥2 modules/screens inside a single component. Extract to `src/common/modules/{feature}/entities/`

### Constants & Single Source of Truth
- Do NOT duplicate constants (colors, day names, status maps) in both `entities/` and `constants/` files. Define once, import from the canonical location
- Do NOT use `export names` that don't match the file/component PascalCase name (e.g., exporting `SelectField` when the file is `DropdownField.vue`)

### CSS / SCSS
- Do NOT use `!important` in global styles (`.scss` files in `src/assets/` or `src/common/`)
- Do NOT define atomic utility classes (`.gap-*`, `.cursor-*`, `.flex-*`) at global scope without a project-specific prefix
- Do NOT use `:deep()` overrides when Vuetify slot system is available
- Do NOT duplicate styles in both global `.scss` files and component `<style scoped>`

### TypeScript & Quality
- Do NOT use `any` type — use proper generics or `unknown` with type guards
- Do NOT use raw `axios` in composables — use `BaseHttpClient` or `axiosInstance` from `@/config/api`
- Do NOT leave `setTimeout`/`setInterval` without corresponding `clearTimeout`/`clearInterval` in `onBeforeUnmount`
- Do NOT use `e.keyCode` — use `e.key` instead (keyCode is deprecated)

### Async & Composables
- Do NOT skip AbortController in composables with async callbacks — pending requests must be cancelled on component unmount
- Do NOT swallow errors in async composables — re-throw so the caller can handle them
- Do NOT use `await` on an async call inside a try/catch that silently absorbs errors
- Do NOT forget debounce on user interaction callbacks (search, sort, pagination) that trigger API calls

### Shared Composables
- Shared composables in `src/common/composables/` **are allowed** to be called directly from smart components. Controller layer is only required for feature-specific logic
