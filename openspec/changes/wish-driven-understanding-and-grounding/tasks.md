# Tasks: Wish-Driven Understanding & Anti-Wishful-Prose Grounding

- [x] **Task 1 (L2 Engine)**: Implement `validateWishUnderstanding` and `scanWishfulProseRules` in `scripts/check-pstack-sync.mjs`.
  - Verify: `node --test tests/wish-driven-understanding-and-grounding.test.mjs` (Exit 0)
- [x] **Task 2 (L1 Route Map, Reference & Workflow)**: Register `wish-driven-understanding` in `docs/pstack-openspec-route-map.json` (keeping `routes.length === 23`), update `workflows/no-prose.md` and `skills/pstack-openspec/references/operating-invariants-full.md`.
  - Verify: `node --test tests/wish-driven-understanding-and-grounding.test.mjs` (Exit 0)
- [x] **Task 3 (Tests, Guards, Global Sync & Push)**: Create `tests/wish-driven-understanding-and-grounding.test.mjs`, run tests + `guard:pstack-sync` + `guard:maintenance` + `guard:anti-hardcoding` + `openspec validate` + `sync-to-global.ps1`, commit, and push `release/ps-openspec-v3.00`.
  - Verify: Exit 0
