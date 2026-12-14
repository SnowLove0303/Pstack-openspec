# Design: Cross-Batch Silent Regression Guard & `Why` Adversarial Audit

## Tri-Account Separation (Engine / Schema / Fixture)
- **L2 Engine (`scripts/check-diff-regression-and-tampering.mjs` & `scripts/check-anti-hardcoding.mjs`)**:
  - `scanTestDiffForTampering(diffText, filePath, options)`: Pure unified-diff analyzer detecting added skip/only markers, silent catch blocks, and net assertion removals or strict-to-truthy downgrades in test files.
  - `validateCrossBatchScopeAndWhyAudit({ changedFiles, authorizedPaths, whyAuditRecords })`: Pure contract validator enforcing authorized file scope and mandatory 4-field `Why` adversarial audit records (`linkedReqOrIssue`, `whyNecessary`, `whyNoSilentRegression`, `testIntegrityVerdict`).
  - Wire `scanTestDiffForTampering` into `scripts/check-anti-hardcoding.mjs` `--git-diff` execution so every `/mech-audit` and `/ps-verify` automatically enforces test integrity.
- **L1 Schema & Governance**:
  - `GEMINI.md` (`<= 8192` bytes): Codify mandatory `Why` adversarial audit on all code changes and prohibition of test weakening/unauthorized legacy edits.
  - `skills/pstack-openspec/references/operating-invariants-full.md`: Add Axiom 100 `CROSS_BATCH_REGRESSION_&_WHY_ADVERSARIAL_AUDIT_PROTOCOL`.
  - `skills/ortho-audit/SKILL.md`, `workflows/ortho-audit.md`, `workflows/ps-verify.md`: Require `Why` adversarial audit table & `check-diff-regression-and-tampering.mjs` verification in every round.
  - `docs/toolbox-index.json`, `package.json`, `scripts/sync-to-global.mjs`: Register `guard:diff-regression` and sync globally.
- **Fixture & Verification (`tests/cross-batch-why-audit.test.mjs`)**:
  - Falsifiable unit, CLI E2E, and L1 parity tests.
