# Tasks: `/gate1-audit` Anti-Evaporation & Gate 1 Itemized Audit

- [x] **Task 1 (L4 Slash Command & Guide)**: Create `workflows/gate1-audit.md` and register `/gate1-audit` in `workflows/ps-guide.md`.
  - Verify: `node --test tests/gate1-audit-command.test.mjs` (Exit 0)
- [x] **Task 2 (L2 Guard)**: Implement `validateGate1Audit` in `scripts/check-problem-ledger-ruling.mjs`.
  - Verify: `npm run guard:problem-ruling` (Exit 0)
- [x] **Task 3 (Tests, Guards, Global Sync & Push)**: Create `tests/gate1-audit-command.test.mjs`, run tests + `guard:maintenance` + `guard:problem-ruling` + `guard:anti-hardcoding` + `openspec validate` + `sync-to-global.ps1`, commit, and push `release/ps-openspec-v3.00`.
  - Verify: Exit 0
