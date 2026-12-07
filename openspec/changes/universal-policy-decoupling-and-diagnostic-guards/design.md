# Design: Universal Policy-Decoupling, Anti-Silent-Fallback & Aggregated Diagnostics

## 1. Three-Tier Separation
- **L2 Engine (`scripts/check-anti-hardcoding.mjs`, `scripts/check-blind-audit.mjs`)**: Pure AST/regex/structural scanners `scanPolicyPointerCoupling`, `scanSilentNumericFallbackDefaults`, and `validateAggregatedDiagnostics`.
- **L1 Policy & Audit Specs (`skills/ortho-audit/SKILL.md`, `operating-invariants-full.md`)**: Codifies all three universal invariants without business-domain terms.
- **Tests (`tests/universal-policy-decoupling-and-diagnostic-guards.test.mjs`)**: Verifies positive, cross-scenario, and falsifiable negative cases.

## 2. Axiom 85 Four-Part Universality Proof
1. **Context-Stripping**: Applies to any L1/L2 architecture, any parameterized renderer/processor, and any pre-flight validation pipeline.
2. **Non-Externalizable**: Must live in `Ps-openspec` shared L2 guards so all projects inherit the protection.
3. **Universal Invariant**: Zero L2→L1 named-rule pointers; zero silent numeric fallbacks; aggregated multi-error diagnostics.
4. **Orthogonal Variants (>= 2)**: (a) Document/layout engine consuming L1 formatting schemas; (b) API/ETL pipeline consuming L1 validation & transformation policies.
