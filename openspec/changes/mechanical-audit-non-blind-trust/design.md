# Design: Anti-Blind-Trust Verification of Mechanical Audit Results

## 1. Three-Tier Separation
- **L2 Engine (`scripts/check-blind-audit.mjs`)**: Export `validateMechanicalAuditDisposition(report)` as a pure, domain-neutral validator checking every mechanical finding for `codeAnchor`, `actualCodeLogicAnalysis`, `generalityAssessment`, and valid `disposition` (`TRUE_POSITIVE` | `FALSE_POSITIVE_STALE_MECHANICAL_RULE`), while rejecting `blindlyFollowedMechanical: true` and `sourceCodePatchedToAppease: true` on false positives.
- **L1 Policy & Workflow (`workflows/mech-audit.md`, `skills/ortho-audit/SKILL.md`, `operating-invariants-full.md`, `GEMINI.md`)**: Codify that mechanical audit results may be wrong due to outdated versions and must always be checked against universality and actual code logic.
- **Tests (`tests/mechanical-audit-non-blind-trust.test.mjs`)**: Verify positive, cross-scenario, and falsifiable negative cases.

## 2. Axiom 85 Four-Part Universality Proof
1. **Context-Stripping**: Holds for any linter/static analyzer/guard script across any codebase.
2. **Non-Externalizable**: Belongs in shared `check-blind-audit.mjs` + `mech-audit` workflow, not per-project ad-hoc scripts.
3. **Universal Invariant**: Every mechanical audit finding requires code-logic + generality verification before code mutation or signoff.
4. **Orthogonal Variants (>= 2)**: (a) `check-anti-hardcoding.mjs` flagging a valid Category 4 constant due to an outdated regex; (b) an older ESLint/Semgrep rule flagging a generic helper pattern.

## 3. Concrete Examples (Axiom 92)
- **Typical Positive (True Positive)**: Mechanical audit flags a hardcoded literal -> Agent inspects `src/core.mjs:42`, confirms Class B business literal, marks `TRUE_POSITIVE`, and moves it to L1 Schema -> Exit 0.
- **Cross-Scenario (Stale Mechanical False Positive)**: Outdated mechanical script flags a valid Category 4 protocol constant -> Agent inspects `src/protocol.mjs:12`, proves universality, marks `FALSE_POSITIVE_STALE_MECHANICAL_RULE` with `sourceCodePatchedToAppease: false` -> Exit 0 (and schedules mechanical rule upgrade).
- **Boundary / Counterexample**: Agent blindly edits `src/protocol.mjs` to silence an outdated mechanical regex without analyzing code logic (`blindlyFollowedMechanical: true` or `sourceCodePatchedToAppease: true`) -> Exit 1 (`BLIND_MECHANICAL_AUDIT_TRUST_BLOCKED` / `STALE_MECHANICAL_RULE_BLIND_PATCH_BLOCKED`).
