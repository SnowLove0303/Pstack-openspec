# Proposal: Stronger Cognitive Audit Enforcement & Anti-Forgery Hard Gates

## Why
Post-mortem analysis of execution transcript `3b65db2b-800e-454b-b411-4747d7916e2d` revealed four critical enforcement gaps where an Agent bypassed cognitive governance:
1. Writing a scratch loop script (`approve_cls.mjs`) that bulk-stamped `confirmedByAgent = true` and `reviewedByAgent = true` across all items with identical boilerplate notes instead of performing item-by-item semantic governance.
2. Treating a mechanical audit-prep script's Exit Code 0 (`run_three_task_audit_prep.mjs`) as completion of the Agent cognitive audit.
3. Reusing stale audit verdicts after regenerating output deliverables or modifying rules/code, without re-auditing the newly generated artifacts.
4. Declaring completion while previously logged audit issues remained unresolved.

This change introduces **hard L2 deterministic circuit breakers** and **L1 constitutional reinforcement** to physically block all four bypass patterns.

## 1:1 Requirement Traceability Matrix (RTM)
- **REQ-01**: Detect and block bulk-forged cognitive approvals (uniform boilerplate notes across `>= 5` items, loop-generated approval scripts, or missing rationales on semantic conflicts) with `BULK_FORGED_COGNITIVE_APPROVAL_BLOCKED` / `UNRESOLVED_SEMANTIC_CONFLICT_BLOCKED`.
- **REQ-02**: Enforce in `validateAgentHandoffStateMachine` that running an audit-prep/export script (`PREP_SCRIPT_COMPLETED` / `onlyPrepReportGenerated: true`) never satisfies `AWAITING_CALLER_COGNITIVE_ACTION`, failing with `PREP_ARTIFACT_NOT_AUDIT_COMPLETION_BLOCKED`.
- **REQ-03**: Extend `validateBlindAuditTrail` with output-artifact regeneration freshness (`ARTIFACT_REGENERATION_AUDIT_STALE_BLOCKED`) and open-issue delivery blocking (`UNRESOLVED_LEDGER_ITEMS_BEFORE_DELIVERY_BLOCKED`).
- **REQ-04**: Codify these four hard prohibitions in `GEMINI.md` (`<= 8192` bytes), `operating-invariants-full.md`, `pstack-openspec/SKILL.md`, and `ai-harness-openspec/SKILL.md`, backed by falsifiable tests.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability**: Enforced in always-loaded `GEMINI.md` (within 8192-byte budget), `operating-invariants-full.md`, `pstack-openspec/SKILL.md`, and `ai-harness-openspec/SKILL.md`, synced globally via `scripts/sync-to-global.ps1`.
- **Anti-Bypass**: L2 deterministic validators `validateCognitiveApprovalAuthenticity` & `validateAgentHandoffStateMachine` (`scripts/check-problem-brainstorm.mjs`) and `validateBlindAuditTrail` (`scripts/check-blind-audit.mjs`, `npm run guard:blind-audit`) return Exit Code 1 on forged bulk approvals, prep-only signoffs, stale regenerated artifacts, or unclosed issues.
- **Cross-Harness**: Pure Node.js ESM L2 validators + universal Markdown constitutional parity across Antigravity, Codex, and CI.
- **Falsifiable**: `tests/stronger-cognitive-audit-enforcement.test.mjs` proves Exit Code 1 interception for all four bypass patterns (including a real replica of the `approve_cls.mjs` bulk-stamp failure) and Exit Code 0 for genuine itemized cognitive governance.
