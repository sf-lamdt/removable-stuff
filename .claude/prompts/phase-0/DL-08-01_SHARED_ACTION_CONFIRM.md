# Implement Screen

Implement DL-08-01_SHARED_ACTION_CONFIRM. Read architecture-guideline.md + feature-implementation-workflow.md first. Fetch frontend rules via MCP. Fetch SDD via MCP.

## 3 Layers

**L1** → types.ts, mock-data.ts, mock-repository.ts, entities/entities.ts

**L2** → repository.ts, usecases/, controller/controller.ts

**L3** → view/*.vue, view/components/*.vue

## Rules
- API layer already done — skip
- SDD = source of truth
- Use skills: `generate-domain-logic`, `rbac-implementation`, `review-implementation`, `lint-quality-gates`
- Run lint/build and compact after each layer
- After all layers: create `.gap/DL-08-01_SHARED_ACTION_CONFIRM.md` gap report
- Log total time to generate on report pdele