# Mock API Rules

This instruction file has been refactored into the `/generate-mock-api` skill.

Use the skill: `/generate-mock-api` with an API document ID (e.g., `API-03-01`) to generate mock API files (types, mock data, repository) following all project conventions.

The skill handles:
- Fetching API specs from `get_mock_api_document` and `get_mock_api_common`
- Generating types (`src/api/{module}/{feature}/types.ts`)
- Generating mock data (`src/modules/{module}/{feature}/{verb}/mock/{feature}.mock.ts`)
- Generating repository with mock wiring (`src/api/{module}/{feature}/repository.ts`)
- Adding API URL constants to `src/common/const/urls.ts`

See `.claude/skills/generate-mock-api/SKILL.md` for the full specification.
