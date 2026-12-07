# Tasks: Universal Policy-Decoupling, Anti-Silent-Fallback & Aggregated Diagnostics

- [x] **Task 1 (L2 Hardcoding & Fallback Scanners)**: Implement `scanPolicyPointerCoupling` and `scanSilentNumericFallbackDefaults` in `scripts/check-anti-hardcoding.mjs`.
  - Verify: `node --test tests/universal-policy-decoupling-and-diagnostic-guards.test.mjs` (Exit 0)
- [x] **Task 2 (L2 Aggregated Diagnostics Validator)**: Implement `validateAggregatedDiagnostics` in `scripts/check-blind-audit.mjs`.
  - Verify: `node --test tests/universal-policy-decoupling-and-diagnostic-guards.test.mjs` (Exit 0)
- [x] **Task 3 (L1 Specs & Tests)**: Update `skills/ortho-audit/SKILL.md` and `skills/pstack-openspec/references/operating-invariants-full.md`; create `tests/universal-policy-decoupling-and-diagnostic-guards.test.mjs`.
  - Verify: `node --test tests/universal-policy-decoupling-and-diagnostic-guards.test.mjs tests/blind-auditor-real-witness.test.mjs tests/harness-enforcement-assessment.test.mjs` (Exit 0)
- [x] **Task 4 (Guards, Global Sync & Push)**: Run `guard:maintenance`, `guard:anti-hardcoding`, `guard:blind-audit`, `guard:single-entry-hub`, `openspec validate`, `sync-to-global.ps1`, commit, and push `release/ps-openspec-v3.00`.
  - Verify: Exit 0
