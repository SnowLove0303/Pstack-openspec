# Design: Cognitive Non-Delegation to Scripts

## 1. Three-Tier Separation
- **L2 Engine (`scripts/check-problem-brainstorm.mjs` & `scripts/check-anti-hardcoding.mjs`)**: Exports `scanScriptSubstitutingCognition(sourceCode, filePath)` and wires it directly into `auditFilesForHardcoding()`.
- **L1 Constitutional Mirrors (`GEMINI.md`, `operating-invariants-full.md`, `skills/ortho-audit/SKILL.md`)**: Codifies the non-delegation boundary between deterministic scripts and Agent cognition.
- **Tests (`tests/cognitive-non-delegation.test.mjs`)**: Verifies both unit detection and `auditFilesForHardcoding` E2E enforcement.

## 2. Axiom 85 Four-Part Universality Proof
1. **Context-Stripping**: Applies to any Agent + Script collaboration workflow regardless of domain.
2. **Non-Externalizable**: Must live in shared `Ps-openspec` L2 scanners wired into `guard:anti-hardcoding`.
3. **Universal Invariant**: Scripts may extract, validate, and block, but never forge Agent cognitive approval flags.
4. **Orthogonal Variants (>= 2)**: (a) Content classification approval script (`confirmedByAgent = true`); (b) Post-build audit signoff script (`reviewedByAgent = true` / `verdict = 'APPROVED'`).
