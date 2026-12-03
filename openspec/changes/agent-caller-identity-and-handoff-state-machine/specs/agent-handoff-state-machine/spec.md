# Specification: Caller Agent Identity Self-Awareness & Explicit Handoff State Machine (Axiom 98)

## ADDED Requirements

### Requirement: Explicit State Machine Contract for Mechanical-to-Agent Handoffs
When a generic mechanical program reaches a boundary requiring Agent cognitive judgment or user-proxy action, it SHALL NOT emit prose-only third-person hints; it MUST emit an explicit state-machine contract with `state: 'AWAITING_CALLER_COGNITIVE_ACTION'`, first-person caller binding (`targetActor: 'CALLING_AGENT_YOU'` or `'AGENT_USER_PROXY'`), `forbiddenActions` containing `'RETRY_MECHANICAL_STEP'`, and a non-empty `requiredCognitiveArtifact` specification.

#### Scenario: Third-person prose-only handoff is rejected
- **WHEN** a mechanical handoff payload enters `AWAITING_CALLER_COGNITIVE_ACTION` with ambiguous third-person `targetActor` (e.g., `"agent"`) or omits `RETRY_MECHANICAL_STEP` from `forbiddenActions`
- **THEN** `validateAgentHandoffStateMachine` SHALL fail with `AMBIGUOUS_THIRD_PERSON_AGENT_HANDOFF_BLOCKED` or `MISSING_MECHANICAL_RETRY_LOCK_BLOCKED` (Exit Code 1).

#### Scenario: Valid first-person state-machine handoff is accepted
- **WHEN** a mechanical handoff payload sets `state: 'AWAITING_CALLER_COGNITIVE_ACTION'`, `targetActor: 'CALLING_AGENT_YOU'`, `forbiddenActions: ['RETRY_MECHANICAL_STEP']`, and `requiredCognitiveArtifact: '.harness/cognitive-decision.json'`
- **THEN** `validateAgentHandoffStateMachine` SHALL accept the handoff contract (Exit Code 0).

### Requirement: Mechanical Spin-Loop Circuit Breaker on Uncertified Retry
While a workflow is in `AWAITING_CALLER_COGNITIVE_ACTION`, any attempt by the calling Agent to re-invoke the suspended mechanical step (`attemptAction: 'RETRY_MECHANICAL_STEP'`) without providing a verified cognitive artifact (`hasValidCognitiveArtifact: true`) MUST be deterministically blocked.

#### Scenario: Blind mechanical retry without cognitive artifact is blocked
- **WHEN** the workflow state is `AWAITING_CALLER_COGNITIVE_ACTION` and the caller executes `RETRY_MECHANICAL_STEP` with `hasValidCognitiveArtifact: false`
- **THEN** `validateAgentHandoffStateMachine` SHALL fail with `AGENT_IDENTITY_DRIFT_SPIN_BLOCKED` (Exit Code 1).

#### Scenario: Resumption with verified cognitive artifact succeeds
- **WHEN** the workflow state is `AWAITING_CALLER_COGNITIVE_ACTION` and the caller executes `RESUME_WITH_COGNITIVE_ARTIFACT` with `hasValidCognitiveArtifact: true` and `actorProvenance: 'agent_proxy'`
- **THEN** `validateAgentHandoffStateMachine` SHALL pass (Exit Code 0) and allow transition out of the suspended state.

### Requirement: Supreme Constitutional Parity (Axiom 98)
Axiom 98 MUST be codified in `GEMINI.md` (within the 8192-byte limit), `skills/pstack-openspec/references/operating-invariants-full.md`, `skills/pstack-openspec/SKILL.md`, and `skills/ai-harness-openspec/SKILL.md` using pure domain-neutral software engineering terminology.

#### Scenario: Single-entry hub size and parity remain valid
- **WHEN** `npm run guard:single-entry-hub` and `npm run guard:maintenance` execute after adding Axiom 98
- **THEN** both guards SHALL exit with code 0 and `GEMINI.md` size SHALL remain `<= 8192` bytes.
