# Design: Harness-Level Enforcement Assessment

## Architecture
1. **Protocol & Skill Layer**:
   - `skills/pstack-openspec/references/operating-invariants-full.md`: Define Axiom 93 (`HARNESS_ENFORCEMENT_REALISM_BEFORE_RULE_CHANGE_AXIOM`).
   - `skills/pstack-openspec/references/recursive-self-improvement-protocol.md`: Add the 4-Question Harness Enforcement Assessment as a mandatory gate inside the self-improvement / abstraction pipeline.
   - `skills/pstack-openspec/SKILL.md`: Reference the mandatory 4-Question Harness Enforcement Assessment in the self-iterating defense escalation section.
2. **L2 Verification Layer (`scripts/check-problem-brainstorm.mjs`)**:
   - Export `validateHarnessEnforcementAssessment(evidence)` validating:
     - `reachabilityPath` (non-empty)
     - `antiBypassLayer` (must not be `'prose-only'` / empty; must identify a concrete enforcement tier such as `L1`, `L2`, `Workflow`, `Hook`, or `Schema`)
     - `crossHarnessMapping` (non-empty)
     - `falsifiableTest` (non-empty)
   - Emit `HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED` on failure.
3. **Sync & Parity**:
   - Sync updated skills/references/scripts via `scripts/sync-to-global.ps1` and verify `check-single-entry-hub.mjs`.
