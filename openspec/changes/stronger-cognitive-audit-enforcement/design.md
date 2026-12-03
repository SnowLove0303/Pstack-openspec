# Design: Stronger Cognitive Audit Enforcement & Anti-Forgery Hard Gates

## 1. Three-Tier Separation
- **L2 Engine (`scripts/check-problem-brainstorm.mjs` & `scripts/check-blind-audit.mjs`)**:
  - `validateCognitiveApprovalAuthenticity(submission)`: Pure structural & statistical authenticity check (boilerplate ratio / loop-script flag / conflict rationale).
  - `validateAgentHandoffStateMachine`: Rejects `PREP_SCRIPT_COMPLETED` / `onlyPrepReportGenerated: true`.
  - `validateBlindAuditTrail`: Rejects `ARTIFACT_REGENERATION_AUDIT_STALE_BLOCKED` and `UNRESOLVED_LEDGER_ITEMS_BEFORE_DELIVERY_BLOCKED`.
- **L1 Constitutional Mirrors (`GEMINI.md`, `operating-invariants-full.md`, `pstack-openspec/SKILL.md`, `ai-harness-openspec/SKILL.md`)**: Codify all four prohibitions in domain-neutral engineering terms.
- **Tests (`tests/stronger-cognitive-audit-enforcement.test.mjs`)**: Falsifiable unit + anti-regression tests.

## 2. Axiom 85 Four-Part Universality Proof
1. **Context-Stripping**: Applies to any workflow where an Agent must review/classify items or audit generated artifacts.
2. **Non-Externalizable**: Must live in `Ps-openspec` L2 guards so no project or Agent can bypass it with scratch scripts.
3. **Universal Invariant**: Cognitive approval requires genuine non-uniform rationales; prep scripts are inputs not verdicts; regenerated outputs invalidate prior audits; open issues block delivery.
4. **Orthogonal Variants (>= 2)**: (a) Document/structured-content classification approval; (b) Code/config migration review + regenerated bundle verification.

## 3. Concrete Examples (Axiom 92)
- **Typical Positive**: Agent inspects items, resolves a structural conflict with specific rationale, audits the final regenerated artifact digest, closes all `openIssueIds` -> Exit 0.
- **Cross-Scenario**: Code migration workflow generates a new bundle and runs an export-summary script, then Agent performs fresh cognitive audit on the new bundle digest -> Exit 0.
- **Boundary / Counterexample**: Agent runs a scratch `for`-loop script stamping `'Reviewed by Agent'` on 30 items, or claims `PREP_SCRIPT_COMPLETED` is done, or delivers after regenerating output without re-auditing -> Exit 1 (`BULK_FORGED_COGNITIVE_APPROVAL_BLOCKED` / `PREP_ARTIFACT_NOT_AUDIT_COMPLETION_BLOCKED` / `ARTIFACT_REGENERATION_AUDIT_STALE_BLOCKED`).
