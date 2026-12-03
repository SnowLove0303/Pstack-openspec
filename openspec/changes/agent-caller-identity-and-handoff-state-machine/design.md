# Design: Axiom 98 — Caller Agent Identity & Explicit Handoff State Machine

## 1. Three-Tier Separation (Engine / Schema / Fixture)
- **L0/L2 Engine (`scripts/check-problem-brainstorm.mjs`)**: Pure, domain-neutral state-machine validator `validateAgentHandoffStateMachine(contract, attempt)` enforcing valid state enums, first-person `targetActor`, `RETRY_MECHANICAL_STEP` lock, `requiredCognitiveArtifact`, and spin-loop rejection (`AGENT_IDENTITY_DRIFT_SPIN_BLOCKED`).
- **L1 Constitutional Schema (`GEMINI.md`, `operating-invariants-full.md`, `skills/pstack-openspec/SKILL.md`, `skills/ai-harness-openspec/SKILL.md`)**: Codifies Axiom 98 at supreme governance rank alongside Axiom 84/85/86/89.
- **Fixtures/Tests (`tests/agent-handoff-state-machine.test.mjs`)**: Isolated test suite verifying positive, cross-scenario, and negative/falsifiable cases.

## 2. State Machine Topology
```
[RUNNING_MECHANICAL_STEP]
   │ (hits cognitive boundary)
   ▼
[AWAITING_CALLER_COGNITIVE_ACTION]
   ├─ targetActor: CALLING_AGENT_YOU | AGENT_USER_PROXY
   ├─ forbiddenActions: [RETRY_MECHANICAL_STEP, ...]
   ├─ requiredCognitiveArtifact: <path/schema>
   │
   ├─► RETRY_MECHANICAL_STEP (without artifact) ──► BLOCKED (AGENT_IDENTITY_DRIFT_SPIN_BLOCKED, Exit 1)
   └─► RESUME_WITH_COGNITIVE_ARTIFACT (valid artifact + provenance) ──► [PASSED / NEXT_STEP]
```

## 3. Axiom 85 Four-Part Universality Proof
1. **Context-Stripping Proof**: Removing any specific user project or script name, the state-machine handoff invariant holds for any Agent ↔ mechanical program boundary.
2. **Non-Externalizable Rationale**: Preventing LLM tool-loop inertia requires a shared L2/L1 governance primitive in `Ps-openspec` itself, not ad-hoc per-script prose.
3. **Universal Invariant**: `AWAITING_CALLER_COGNITIVE_ACTION` MUST bind `CALLING_AGENT_YOU` / `AGENT_USER_PROXY`, forbid `RETRY_MECHANICAL_STEP`, and reject uncertified retries with Exit Code 1.
4. **Orthogonal Variants (>= 2)**: (a) Code/audit workflow (`MechAudit` -> `OrthoAudit` semantic judgment), (b) Data/document pipeline (schema check -> Agent user-proxy contextual enrichment).

## 4. Concrete Examples (Axiom 92)
- **Typical Positive**: Mechanical check hits semantic ambiguity -> emits `state: 'AWAITING_CALLER_COGNITIVE_ACTION'`, `targetActor: 'CALLING_AGENT_YOU'`, `forbiddenActions: ['RETRY_MECHANICAL_STEP']`, `requiredCognitiveArtifact: '.harness/decision.json'`. Agent writes artifact and resumes -> Exit 0.
- **Cross-Scenario**: Data validator needs user-proxy field resolution -> emits same contract with `targetActor: 'AGENT_USER_PROXY'`. Agent resolves as user proxy and submits -> Exit 0.
- **Boundary / Counterexample**: Agent ignores contract and calls `RETRY_MECHANICAL_STEP` without artifact (or mechanical script emits vague `"agent should check"` prose) -> Exit 1 (`AGENT_IDENTITY_DRIFT_SPIN_BLOCKED` / `AMBIGUOUS_THIRD_PERSON_AGENT_HANDOFF_BLOCKED`).
