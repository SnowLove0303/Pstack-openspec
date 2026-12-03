# Tasks: Axiom 98 — Caller Agent Identity & Explicit Handoff State Machine

- [x] **Task 1 (L2 Engine)**: Implement `validateAgentHandoffStateMachine` in `scripts/check-problem-brainstorm.mjs` with explicit state enum, first-person `targetActor` check, `RETRY_MECHANICAL_STEP` lock, `requiredCognitiveArtifact` check, and `AGENT_IDENTITY_DRIFT_SPIN_BLOCKED` circuit breaker.
  - Verify: `node --test tests/agent-handoff-state-machine.test.mjs` (Exit 0)
- [x] **Task 2 (L1 Supreme Hub & 3-Mirror Parity)**: Add **Axiom 98** to `GEMINI.md` (keeping total size `<= 8192` bytes), `skills/pstack-openspec/references/operating-invariants-full.md`, `skills/pstack-openspec/SKILL.md`, and `skills/ai-harness-openspec/SKILL.md`.
  - Verify: `npm run guard:single-entry-hub` (Exit 0)
- [x] **Task 3 (Verification & Anti-Regression)**: Create `tests/agent-handoff-state-machine.test.mjs` covering positive, cross-scenario, falsifiable negative cases, and 3-mirror parity; run full relevant guards (`guard:maintenance`, `guard:problem-brainstorm`, `guard:single-entry-hub`, `guard:neutrality`).
  - Verify: `node --test tests/agent-handoff-state-machine.test.mjs tests/agent-stage-no-bypass.test.mjs tests/harness-enforcement-assessment.test.mjs tests/single-entry-hub.test.mjs` and `npm run guard:maintenance && npm run guard:single-entry-hub && npm run guard:problem-brainstorm` (Exit 0)
- [x] **Task 4 (Global Sync & OpenSpec Validation)**: Run `scripts/sync-to-global.ps1` and `npx openspec validate --all --strict`.
  - Verify: Exit 0
