# MCP Mandatory Pre-Coding Checklist

**BEFORE writing or modifying any code**, you MUST complete these steps. No exceptions.

## Step 1: Identify the Feature

Determine which feature/API you are working on. Features follow the ID pattern:
`API-{group}-{number}_{MODULE}_{METHOD}_{NAME}_V{version}` (e.g., `API-01-01_AUTH_POST_SSO_LOGIN_V1.0`)

If you don't know the feature ID, call `mcp__mjdk__list_features` to list all features.

## Step 2: Fetch Feature Context

```
mcp__mjdk__get_feature_context({ featureId: "API-XX-XX_..." })
```

This returns the full API specification including:
- Request/response contracts
- DTO field mappings
- Error codes and business rules
- DB column mappings
- Acceptance criteria

**DO NOT guess API shapes, field names, or error codes. Always fetch first.**

## Step 3: Fetch Screen Spec (if UI work)

If implementing a screen or dialog:
```
mcp__mjdk__get_screen_text({ id: "SC-XX-XX" })   // or "DL-XX-XX" for dialogs
```

## Step 4: Check Mock API Document (if writing mock/repository)

```
mcp__mjdk__get_mock_api_document({ id: "API-XX-XX" })
mcp__mjdk__get_mock_api_common()   // for common error catalog & response shapes
```

## Step 5: Check Entity Mapping (if mapping DTO to domain)

```
mcp__mjdk__get_entity_mapping({ entityName: "User" })  // or any entity name
```

## When You Can Skip

- **Reading code / answering questions** — no MCP call needed
- **Fixing typos, formatting, or lint** — no MCP call needed
- **Refactoring without changing contracts** — no MCP call needed

## Summary

| Action | Required MCP Call |
|--------|------------------|
| New feature implementation | `get_feature_context` + `get_screen_text` |
| Writing repository/network | `get_feature_context` + `get_mock_api_document` |
| Writing mock API code | `get_mock_api_document` + `get_mock_api_common` |
| Mapping DTO to entity | `get_feature_context` + `get_entity_mapping` |
| UI-only changes (existing API) | `get_screen_text` |
| Code review / reading | None |
