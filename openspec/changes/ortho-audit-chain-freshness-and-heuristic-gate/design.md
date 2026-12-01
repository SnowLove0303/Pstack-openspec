# Design: Hardening OrthoAudit Against 5 Systemic Blind Spots

## Architecture
1. **Skill & Workflow Layer (`skills/ortho-audit/SKILL.md`, `workflows/ortho-audit.md`)**:
   - Embed the 5 universal rules directly into Q1–Q5, Step 1, Step 3, and the mandatory Report Template so every future `/ortho-audit` invocation executes them deterministically:
     - `HEURISTIC_POLICY_SUBSTITUTION_BLOCKED` (Q3)
     - `CALL_CHAIN_SCOPE_OMISSION_BLOCKED` (Step 1)
     - `VERIFIER_HEURISTIC_ECHO_BLOCKED` (Q4/Q5)
     - `AUDIT_STALE_AFTER_EDIT_BLOCKED` (Step 0 / Template)
     - Bidirectional False-Positive + False-Negative Probes (Step 3)
2. **L2 Verification Layer (`scripts/check-blind-audit.mjs`)**:
   - Keep existing `validateBlindAuditTrail(trail)` behavior 100% intact for backward compatibility.
   - Add `validateOrthoAuditSnapshot(snapshot)` (and invoke it inside `validateBlindAuditTrail` when `trail.orthoAuditSnapshot` is provided) to enforce:
     - `scopeMode` in `['incremental', 'full-chain']`
     - `excludedModules` each carrying `zeroRefProof` or `userApproved === true`
     - `auditedHead` present and `currentHead === auditedHead && dirtySourceFilesAfterAudit === 0` (otherwise `AUDIT_STALE_AFTER_EDIT_BLOCKED`)
     - `bidirectionalProbes` containing at least one `falsePositiveProbe` and one `falseNegativeProbe` when `retainedConditionCount > 0`.
3. **Sync Layer**:
   - Sync updated `skills/ortho-audit/SKILL.md` and `workflows/ortho-audit.md` to global `~/.gemini/` via `scripts/sync-to-global.ps1`.
