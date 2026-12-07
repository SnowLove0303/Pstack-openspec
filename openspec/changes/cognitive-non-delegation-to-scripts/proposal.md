# Proposal: Cognitive Non-Delegation to Scripts (`COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED`)

## Why
In Agent + Script collaboration workflows, an Agent's irreplaceable value lies in semantic comprehension, dirty-structure reorganization, real-artifact inspection, and universal root-cause judgment. When an Agent writes a script (including transient `scratch/` scripts) to loop-stamp `confirmedByAgent = true`, `reviewedByAgent = true`, or `status = 'CONFIRMED'`—substituting mechanical scripting for its own cognitive work—the Agent defeats its own purpose.

This change adds a dedicated L2 static scanner (`scanScriptSubstitutingCognition`) wired directly into the `check-anti-hardcoding.mjs` CLI pipeline, plus L1 constitutional codification.

## 1:1 Requirement Traceability Matrix (RTM)
- **REQ-01**: Implement `scanScriptSubstitutingCognition(sourceCode, filePath)` in `scripts/check-problem-brainstorm.mjs` to detect and block scripts that bulk-assign Agent cognitive approval flags (`confirmedByAgent`, `reviewedByAgent`, `resolvedByAgent`, `approvedByAgent`) or hardcode `CONFIRMED` / `APPROVED` verdicts (`COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED`, Exit Code 1).
- **REQ-02**: Wire `scanScriptSubstitutingCognition` into `auditFilesForHardcoding()` in `scripts/check-anti-hardcoding.mjs` so CLI/CI `--git-diff` runs enforce it automatically.
- **REQ-03**: Codify the Cognitive Non-Delegation invariant in `GEMINI.md` (`<= 8192` bytes), `operating-invariants-full.md`, and `skills/ortho-audit/SKILL.md`, backed by falsifiable E2E tests in `tests/cognitive-non-delegation.test.mjs`.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability**: Enforced at `GEMINI.md` (within 8192-byte budget), `skills/ortho-audit/SKILL.md`, `operating-invariants-full.md`, and `auditFilesForHardcoding` in `scripts/check-anti-hardcoding.mjs`.
- **Anti-Bypass**: `scanScriptSubstitutingCognition` is wired into `auditFilesForHardcoding()` (`npm run guard:anti-hardcoding -- --git-diff`) and returns Exit Code 1 (`COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED`) on script-forged cognitive approvals.
- **Cross-Harness**: Pure Node.js ESM L2 scanner + Markdown constitutional parity across Antigravity, Codex, and CI.
- **Falsifiable**: `tests/cognitive-non-delegation.test.mjs` replays a loop-approval script (mirroring `approve_cls.mjs`) through both the unit scanner and `auditFilesForHardcoding()` CLI pipeline, proving Exit Code 1 interception, and Exit Code 0 for read-only/format-check scripts.
