# Implement Screen

Implement P-08-03_SHARED_FILE_IMPORT_EXPORT. Read architecture-guideline.md + feature-implementation-workflow.md first. Fetch frontend rules via MCP. Fetch SDD via MCP.

## 3 Layers

**L1** → types.ts, mock-data.ts, mock-repository.ts, entities/entities.ts

**L2** → repository.ts, usecases/, controller/controller.ts

**L3** → view/*.vue, view/components/*.vue

## Rules
- API layer already done — skip
- SDD = source of truth
- Use skills: `generate-domain-logic`, `rbac-implementation`, `review-implementation`, `lint-quality-gates`
- Run lint/build and compact after each layer
- After all layers: create `.gap/P-08-03_SHARED_FILE_IMPORT_EXPORT.md` gap report
- Log total time to generate on report