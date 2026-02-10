# my-vue-base

A lightweight, well-structured Vue 3 + TypeScript starter app with Pinia state management and a feature-oriented, layered architecture. This repository is intended as a solid base for small to medium single-page applications and emphasizes clarity, separation of concerns, and maintainability.

---

## Quick Start (5 minutes)

Prerequisites:

- Node.js (recommended LTS)
- npm (or yarn/pnpm)

Install dependencies and run the dev server:

```bash
# from project root
npm install
npm run dev
```

Open your browser at `http://localhost:5173` (default Vite port) after the server starts.

---

## Docker

Build the production image (Node 24 builder, nginx runtime):

```bash
docker build -t meiji-frontend . --build-arg VITE_BASE_API_URL=http:localhost:3000
```

Run the container (serves on port 80 inside the container):

```bash
docker run -p 5173:80 meiji-frontend
```

Environment variables are baked in at build time (Vite uses `VITE_*`). Rebuild the image after updating any `.env` values or build args.

---

## What this project contains (high level)

- Vue 3 (Composition API) + TypeScript
- Pinia for app state
- Vue Router v4
- Axios for HTTP
- Opinionated feature folder structure: `src/modules/<feature>/...`
- Centralized `common` utilities (network, constants, types)

---

## Project Structure (with visual guide)

```
src/
├── main.ts                    # 🚀 App bootstrap (Pinia, Router setup)
├── App.vue                    # 📱 Root component
│
├── router/
│   ├── index.ts              # Route definitions & guards
│   ├── auth.route.ts         # Auth routes (login, etc.)
│   └── dashboard.route.ts    # Protected routes
│
├── stores/
│   └── user.ts               # 🔑 Global user state (Pinia)
│
├── common/                    # 🛠️ Shared utilities
│   ├── network/
│   │   ├── base-http-client.ts    # HTTP request handler
│   │   └── types.ts               # HttpRequest, HttpResponse, HttpError
│   ├── const/
│   │   ├── constants.ts           # App constants
│   │   ├── routes.ts              # Route name enums
│   │   └── urls.ts                # API endpoints
│   ├── helpers/
│   │   └── helpers.ts             # Utility functions
│   └── interface/
│       └── usecase.ts             # UseCase interface
│
└── modules/                   # 📦 Feature modules
    ├── auth/
    │   ├── login/
    │   │   ├── view/
    │   │   │   └── LoginView.vue          # Login page
    │   │   ├── controller/
    │   │   │   └── controller.ts          # Login form logic
    │   │   ├── usecases/
    │   │   │   └── login.usecase.ts       # Execute login
    │   │   ├── repository/
    │   │   │   ├── repository.ts          # Data access
    │   │   │   └── repository.interface.ts
    │   │   ├── network/
    │   │   │   ├── login.http-client.ts   # HTTP wrapper
    │   │   │   └── login.request.ts       # Request builder
    │   │   └── entities/
    │   │       └──entities.ts            # Types (LoginPayload, etc.)
    │   └── forgot-password/ (same structure)
    │
    └── dashboard/
        ├── view/
        │   └── DashboardView.vue          # Dashboard page
        ├── controller/
        │   └── controller.ts              # Dashboard logic
        ├── usecases/
        │   └── fetch-dashboard.usecase.ts # Data fetching
        ├── repository/
        │   └── repository.ts              # HTTP calls
        ├── network/
        │   └── time.request.ts            # Request definitions
        └── entities/
            └──entities.ts                # Types
```

**Key insight:** Each module is self-contained and follows the same layered pattern.

---

## Key Concepts & Patterns

### Data Flow Diagram (Request → Response)

```
┌──────────────────────────────────────────────────────────────┐
│                         Vue Component                         │
│                     (LoginView.vue)                          │
└────────────────────────┬─────────────────────────────────────┘
                         │ user clicks "Login"
                         ▼
┌──────────────────────────────────────────────────────────────┐
│                      Controller                               │
│            (Pinia Store: loginController)                    │
│          - Manages form state                                │
│          - Calls doLogin()                                   │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌──────────────────────────────────────────────────────────────┐
│                      Use Case                                 │
│              (createLoginUseCase)                            │
│         - Orchestrates business logic                        │
│         - Calls repository.login(credentials)               │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌──────────────────────────────────────────────────────────────┐
│                    Repository                                 │
│           (createLoginRepository)                            │
│       - Prepares HTTP request                                │
│       - Calls httpClient.request()                          │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌──────────────────────────────────────────────────────────────┐
│                   HTTP Client                                 │
│             (BaseHttpClient.request)                         │
│       - Sends request via axios                              │
│       - Unwraps response envelope                            │
│       - Normalizes errors                                    │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
                  ┌──────────────┐
                  │  Backend API  │
                  └──────────────┘
```

**Key idea:** Each layer has one job. Easy to test, change, and debug.

### Module Pattern (applied to each feature)

```
Feature Module (e.g., auth/login)
│
├── view/          → What users see (Vue component)
├── controller/    → How UI behaves (state + methods)
├── usecases/      → What the app does (business logic)
├── repository/    → How to get/send data
├── network/       → Low-level HTTP details
└── entities/      → TypeScript types & interfaces
```

- **view** talks only to **controller**.
- **controller** talks to **usecase** and **repository**.
- **repository** talks to **network** (HTTP client).
- **network** talks to backend API.
- **entities** are used everywhere (shared types).

**Benefits:**

- Each layer can be tested independently (mock dependencies).
- Easy to swap implementations (e.g., localStorage → cookies).
- Clear responsibilities = easy to find bugs.

---

## Environment & Configuration

Set API base URL in environment variables (Vite):

Create a `.env` or `.env.local` in the project root and add:

```text
VITE_BASE_API_URL=https://api.example.com
```

Restart the dev server after changing env vars.

---

## Running checks

Type check (recommended before commits):

```bash
npm run type-check
```

Lint and auto-fix:

```bash
npm run lint
```

Format source files:

```bash
npm run format
```

---

## Testing

This starter does not include unit or e2e tests yet. Recommended next steps:

**Unit Tests (recommended for core logic):**

```
src/modules/auth/login/__tests__/
├── login.usecase.spec.ts        # Test business logic
├── login.repository.spec.ts     # Test data layer
└── login.controller.spec.ts     # Test form handling

Use: vitest or jest
Mock: axios, repositories, stores
```

**E2E Tests (recommended for critical flows):**

```
e2e/
├── login.spec.ts                # Login flow end-to-end
└── dashboard.spec.ts            # Dashboard flow

Use: Cypress or Playwright
Test: Real app in browser (headless)
```

**Current status:** No tests added yet. Start with controller tests (easiest) then repository tests.

## How to add a new feature (step by step)

**Example:** Add a "Profile" page.

```
1. Create folder structure:
   src/modules/profile/
   ├── view/
   │   └── ProfileView.vue
   ├── controller/
   │   └── controller.ts
   ├── usecases/
   │   └── fetch-profile.usecase.ts
   ├── repository/
   │   ├── repository.ts
   │   └── repository.interface.ts
   ├── network/
   │   └── profile.request.ts
   └── entities/
       └── entities.ts

2. Define types (entities.ts):
   export interface UserProfile { ... }

3. Create network request (profile.request.ts):
   export class ProfileRequest { ... }

4. Create repository (repository.ts):
   - Calls httpClient.request()
   - Returns typed data

5. Create usecase (fetch-profile.usecase.ts):
   - Calls repository.fetchProfile()
   - Updates store if needed

6. Create controller (controller.ts):
   - Pinia store with form state
   - Calls usecase on user action

7. Create view (ProfileView.vue):
   - Uses controller store
   - Displays data

8. Add route (src/router/profile.route.ts):
   - Import ProfileView
   - Define route with path & meta

9. Link in router/index.ts:
   - import profileRoutes
   - Add to routes array
```

**Repeat this pattern for every feature!**
