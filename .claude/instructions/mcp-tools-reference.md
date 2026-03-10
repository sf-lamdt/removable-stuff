# MCP Tools Reference

Quick reference for all available MCP tools (provider: `mjdk`).

---

## Discovery & Listing Tools

| Tool | Purpose | When to Use |
|------|---------|-------------|
| `list_features` | List all feature IDs | Finding the right feature ID to work on |
| `list_api_docs` | List all API documentation | Browsing available API specs |
| `list_pending_screen` | List screens not yet implemented | Planning which screen to build next |
| `list_pending_for_frontend` | List APIs pending FE implementation | Finding FE work items |
| `list_pending_backend_features` | List APIs pending BE implementation | Checking if BE dependency is ready |
| `list_implemented_backend_features` | List APIs with BE done | Verifying BE is ready before FE starts |

---

## Context & Documentation Tools

| Tool | Params | Purpose |
|------|--------|---------|
| `get_feature_context` | `featureId: string` | Full API spec (contracts, errors, mappings, acceptance criteria) |
| `get_api_doc` | `featureId: string` | API documentation created by Backend |
| `get_screen_text` | `id: string` (SC-XX-XX or DL-XX-XX) | Screen/dialog spec with UI requirements |
| `get_mock_api_document` | `id: string` (API-XX-XX) | Mock API rules for a specific API |
| `get_mock_api_common` | _(none)_ | Common error catalog & standard response shapes |
| `get_entity_mapping` | `entityName: string` | FE-BE entity field mapping |
| `get_diff` | _(check params)_ | View recent code changes |

---

## Availability Check

| Tool | Params | Purpose |
|------|--------|---------|
| `is_available_screen` | `screenId: string` | Check if all APIs for a screen are BE-implemented |

---

## Status Update Tools

| Tool | Params | Purpose |
|------|--------|---------|
| `mark_frontend_complete` | `featureId: string` | Mark FE implementation as done |
| `mark_backend_implemented` | `featureId: string` | Mark BE implementation as done |

---

## Review & Commit Tools

| Tool | Params | Purpose |
|------|--------|---------|
| `review_be` | `id: string` (API-XX-XX) | Review BE code against API doc rubric |
| `commit_changes` | `message: string`, `branch?: string`, `remote?: string` | Commit & push to shared context repo |
| `create_api_doc` | `featureId: string` | Create a new API doc entry |

---

## Common Workflows

### "What should I work on next?"
1. `list_pending_for_frontend` → get list of pending FE APIs
2. `is_available_screen({ screenId })` → check if BE is ready
3. `get_feature_context({ featureId })` → fetch full spec
4. Start implementation

### "I finished implementing a feature"
1. Verify code is correct and tested
2. `mark_frontend_complete({ featureId })` → update status

### "I need to write mock API code"
1. `get_mock_api_document({ id })` → get mock rules for the API
2. `get_mock_api_common()` → get common error catalog & response shapes
3. Follow rules in `mock-api-rules.md`
