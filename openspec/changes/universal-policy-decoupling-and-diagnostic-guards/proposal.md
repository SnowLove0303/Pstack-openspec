# Proposal: Universal Policy-Decoupling, Anti-Silent-Fallback & Aggregated Diagnostics Guards

## Why
Analyzing multi-turn production failures in `3b65db2b-800e-454b-b411-4747d7916e2d` revealed three universal engineering gaps not yet mechanically guarded in `Ps-openspec`:
1. **L2-to-L1 Policy Pointer Explosion**: Even when business rules are externalized to L1, L2 core modules sometimes branch on explicit L1 rule names (e.g. `if (policy.specificFixRule)`), causing L2 to require code edits whenever L1 adds a rule.
2. **Silent Magic-Number Fallbacks**: L2/layout/contract consumers silently falling back to hardcoded numbers when topology/contract parameters are missing (e.g. `indent || 500`, `height ?? 420`) cause silent divergence between producers and auditors.
3. **Single-Error Fail-Fast Diagnostics**: Pre-flight validators aborting on the first error force Agents into tedious one-by-one retry loops instead of emitting an aggregated diagnostic log of all violations at once.

## 1:1 Requirement Traceability Matrix (RTM)
- **REQ-01**: Add `scanPolicyPointerCoupling` in `scripts/check-anti-hardcoding.mjs` to block L2 explicit pointers to named L1 business rules (`L2_TO_L1_POLICY_POINTER_BLOCKED`, Exit Code 1).
- **REQ-02**: Add `scanSilentNumericFallbackDefaults` in `scripts/check-anti-hardcoding.mjs` to block silent magic-number fallback defaults on topology/contract parameters (`SILENT_FALLBACK_DEFAULT_BLOCKED`, Exit Code 1).
- **REQ-03**: Add `validateAggregatedDiagnostics` in `scripts/check-blind-audit.mjs` to enforce `AGGREGATED_ALL` multi-error diagnostic collection (`SINGLE_ERROR_FAIL_FAST_DIAGNOSTIC_BLOCKED`, Exit Code 1).
- **REQ-04**: Codify these universal constraints in `skills/ortho-audit/SKILL.md` and `skills/pstack-openspec/references/operating-invariants-full.md`, backed by falsifiable tests.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability**: Integrated into `scripts/check-anti-hardcoding.mjs`, `scripts/check-blind-audit.mjs`, `skills/ortho-audit/SKILL.md`, and `operating-invariants-full.md`, synced globally via `scripts/sync-to-global.ps1`.
- **Anti-Bypass**: L2 deterministic scanners and validators return Exit Code 1 on policy-pointer coupling, silent numeric fallbacks, or single-error-only diagnostics.
- **Cross-Harness**: Pure Node.js ESM L2 guards + Markdown skill parity across Antigravity, Codex, and CI.
- **Falsifiable**: `tests/universal-policy-decoupling-and-diagnostic-guards.test.mjs` proves Exit Code 1 interception for all three anti-patterns and Exit Code 0 for generic operator dispatch, Fail-Closed parameter access, and aggregated diagnostics.
