# Tasks: Stronger Cognitive Audit Enforcement & Anti-Forgery Hard Gates

- [x] **Task 1 (L2 Anti-Forgery & Prep Guard)**: Implement `validateCognitiveApprovalAuthenticity` and extend `validateAgentHandoffStateMachine` in `scripts/check-problem-brainstorm.mjs`.
  - Verify: `node --test tests/stronger-cognitive-audit-enforcement.test.mjs` (Exit 0)
- [x] **Task 2 (L2 Artifact Freshness & Open-Issue Gate)**: Extend `validateBlindAuditTrail` in `scripts/check-blind-audit.mjs` for `ARTIFACT_REGENERATION_AUDIT_STALE_BLOCKED` and `UNRESOLVED_LEDGER_ITEMS_BEFORE_DELIVERY_BLOCKED`.
  - Verify: `npm run guard:blind-audit` (Exit 0)
- [x] **Task 3 (L1 Constitutional Parity)**: Update `GEMINI.md` (`<= 8192` bytes), `skills/pstack-openspec/references/operating-invariants-full.md`, `skills/pstack-openspec/SKILL.md`, and `skills/ai-harness-openspec/SKILL.md`.
  - Verify: `npm run guard:single-entry-hub` (Exit 0)
- [x] **Task 4 (Tests, Guards, Global Sync & Push)**: Create `tests/stronger-cognitive-audit-enforcement.test.mjs`, run test suite + all guards + `sync-to-global.ps1` + `openspec validate`, commit, and push `release/ps-openspec-v3.00`.
  - Verify: Exit 0
