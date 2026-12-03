# Tasks: Anti-Blind-Trust Verification of Mechanical Audit Results

- [x] **Task 1 (L2 Engine)**: Implement `validateMechanicalAuditDisposition` in `scripts/check-blind-audit.mjs` blocking `BLIND_MECHANICAL_AUDIT_TRUST_BLOCKED` and `STALE_MECHANICAL_RULE_BLIND_PATCH_BLOCKED`.
  - Verify: `node --test tests/mechanical-audit-non-blind-trust.test.mjs` (Exit 0)
- [x] **Task 2 (L1 Workflow & Constitutional Parity)**: Update `workflows/mech-audit.md`, `skills/ortho-audit/SKILL.md`, `skills/pstack-openspec/references/operating-invariants-full.md`, and `GEMINI.md` (`<= 8192` bytes).
  - Verify: `npm run guard:single-entry-hub` (Exit 0)
- [x] **Task 3 (Tests & Guards)**: Create `tests/mechanical-audit-non-blind-trust.test.mjs` and run test suite + `guard:maintenance` + `guard:blind-audit` + `guard:anti-hardcoding`.
  - Verify: Exit 0
- [x] **Task 4 (Global Sync & Push)**: Run `scripts/sync-to-global.ps1`, `openspec validate`, commit, and push `release/ps-openspec-v3.00` to `origin`.
  - Verify: Exit 0
