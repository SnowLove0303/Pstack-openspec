# Proposal: Anti-Blind-Trust Verification of Mechanical Audit Results

## Why
Mechanical audit scripts (such as `MechAudit` / `check-*.mjs` / linters) can be outdated, heuristic-bound, or incomplete. Blindly trusting a mechanical audit result—either blindly patching source code to appease a stale red-light false positive, or blindly accepting a green-light exit code 0 without inspecting actual code logic—introduces regressions and context-fitting hacks. Every mechanical audit result MUST be verified against **universality (Axiom 84/85)** and **actual code logic** before taking action.

## 1:1 Requirement Traceability Matrix (RTM)
- **REQ-01**: Establish as a mandatory rule that mechanical audit results are not infallible (they may be wrong due to outdated mechanical audit versions) and MUST be investigated based on universality and actual code logic.
- **REQ-02**: Enforce L2 deterministic validation (`validateMechanicalAuditDisposition`) requiring every mechanical audit finding to carry `codeAnchor`, `actualCodeLogicAnalysis`, `generalityAssessment`, and an explicit disposition (`TRUE_POSITIVE` or `FALSE_POSITIVE_STALE_MECHANICAL_RULE`), blocking blind compliance (`BLIND_MECHANICAL_AUDIT_TRUST_BLOCKED`).

## Harness Enforcement Assessment (Axiom 93)
- **Reachability**: Enforced in `workflows/mech-audit.md` (every `/mech-audit` run), `skills/ortho-audit/SKILL.md` (Step 4 anti-blind-trust loop), `skills/pstack-openspec/references/operating-invariants-full.md`, and `GEMINI.md` (within 8192-byte limit).
- **Anti-Bypass**: L2 validator `validateMechanicalAuditDisposition` in `scripts/check-blind-audit.mjs` (`npm run guard:blind-audit`) returns Exit Code 1 (`BLIND_MECHANICAL_AUDIT_TRUST_BLOCKED`, `STALE_MECHANICAL_RULE_BLIND_PATCH_BLOCKED`) when mechanical results are accepted or acted upon without code-logic and universality verification.
- **Cross-Harness**: Pure Node.js ESM validator + Markdown workflow/skill parity across Antigravity, Codex, and CI.
- **Falsifiable**: `tests/mechanical-audit-non-blind-trust.test.mjs` proves Exit Code 1 rejection on missing code-logic analysis, missing generality assessment, or blind patching of stale mechanical false positives, and Exit Code 0 on verified `TRUE_POSITIVE` and `FALSE_POSITIVE_STALE_MECHANICAL_RULE` dispositions.
