# Proposal: Cross-Batch Silent Regression Guard & Mandatory `Why` Adversarial Audit (`WHY_ADVERSARIAL_AUDIT_MISSING_BLOCKED`)

## Why
In multi-round agentic vibe coding, Agents frequently exhibit two destructive failure modes:
1. **Cross-Batch Silent Regression**: Modifying existing working logic outside the authorized scope of the current batch without causal justification, silently breaking prior invariants.
2. **Gate Distortion (Test Tampering / Assertion Weakening)**: Inserting `.skip`/`.only`, swallowing errors in empty `catch {}`, or weakening strict assertions (`toEqual` -> `toBeTruthy`) in existing tests so broken code passes CI green.

Building on open-source guardrails (`agent-guard`, `invariant-lock`, `CrossAudit`, and Stryker-style oracle integrity), this change introduces deterministic L2 test-tampering & scope-drift detection plus a mandatory **`Why` Adversarial Audit** across all code changes in every round.

## 1:1 Requirement Traceability Matrix (RTM)
- **REQ-01**: Implement `scripts/check-diff-regression-and-tampering.mjs` with `scanTestDiffForTampering()` (detecting `TEST_TAMPERING_SKIP_OR_ONLY_BLOCKED`, `TEST_ASSERTION_WEAKENING_BLOCKED`, `TEST_SILENT_SWALLOW_BLOCKED`) and `validateCrossBatchScopeAndWhyAudit()` (detecting `CROSS_BATCH_SCOPE_DRIFT_BLOCKED` and `WHY_ADVERSARIAL_AUDIT_MISSING_BLOCKED`), plus CLI `--git-diff` support and `npm run guard:diff-regression`.
- **REQ-02**: Wire `scanTestDiffForTampering` into `scripts/check-anti-hardcoding.mjs` `--git-diff` pipeline so every `/mech-audit` and `/ps-verify` run enforces it automatically.
- **REQ-03**: Enforce the mandatory `Why` Adversarial Audit & anti-test-tampering protocol across every task round in `GEMINI.md` (`<= 8192` bytes), `skills/pstack-openspec/references/operating-invariants-full.md`, `skills/ortho-audit/SKILL.md`, `workflows/ortho-audit.md`, `workflows/ps-verify.md`, `docs/toolbox-index.json`, and `scripts/sync-to-global.mjs`.
- **REQ-04**: Add falsifiable unit + E2E CLI tests in `tests/cross-batch-why-audit.test.mjs` proving Exit Code 1 interception on test weakening, scope drift, and missing `Why` audit records, and Exit Code 0 on compliant changes.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability**: Enforced in `GEMINI.md` (Single-Entry Hub `<= 8192` bytes), `/ortho-audit`, `/ps-verify`, `docs/toolbox-index.json`, and synced globally via `scripts/sync-to-global.ps1` to `C:\Users\Administrator\.gemini`.
- **Anti-Bypass**: `scripts/check-diff-regression-and-tampering.mjs` is wired into `npm run guard:anti-hardcoding -- --git-diff` and `npm run guard:diff-regression`, returning Exit Code 1 on test `.skip`/assertion-weakening, unauthorized scope drift, or missing `Why` adversarial audit records.
- **Cross-Harness**: Pure Node.js ESM L2 guard + Markdown constitutional parity across Antigravity, Codex, and CI.
- **Falsifiable**: `tests/cross-batch-why-audit.test.mjs` replays diff fixtures containing `.skip` injection, `toEqual` -> `toBeTruthy` weakening, empty `catch {}`, out-of-scope file edits, and missing `Why` audit fields, proving Exit Code 1 interception and Exit Code 0 pass on valid new regression tests + complete `Why` audit records.
