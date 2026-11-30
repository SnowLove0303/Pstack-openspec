## ADDED Requirements

### Requirement: Agent-Owned Workflow Stage No Mechanical Bypass
For any workflow stage designated as Agent-owned or cognitive-required, agents MUST NOT bypass cognitive execution via unattended deterministic script defaults or silent fallbacks. Downstream consumers MUST fail closed when authentic agent cognitive intervention proof is missing, and scripts MUST NOT forge agent-review signatures.

#### Scenario: Mechanical bypass of cognitive stage is blocked
- **WHEN** a workflow stage marked as Agent-owned is executed solely by a deterministic script fallback or carries a script-forged review flag without authentic strategy-anchor reads and cognitive decisions
- **THEN** validation MUST fail with `COGNITIVE_STAGE_BYPASSED_BLOCKED`

### Requirement: Problem Task Mandatory Ledger and Reference-Artifact Parity
Any defect report, rework directive, or standard-deviation feedback MUST be ingested into the atomic `[ISSUE-xx]` problem ledger. When a reference artifact or target standard exists, the agent MUST directly inspect the real final output and verify parity against the reference before declaring completion.

#### Scenario: Missing reference parity verification is blocked
- **WHEN** a problem-task or generation delivery relies solely on script exit code 0 without directly verifying real output parity against the user-provided reference standard
- **THEN** validation MUST fail with `REFERENCE_ARTIFACT_PARITY_MISSING_BLOCKED`

#### Scenario: Complete cognitive stage and reference parity proof passes
- **WHEN** all Agent-owned stages record authentic strategy anchors, cognitive modifications, non-forged execution mode, and verified reference parity
- **THEN** `validateAgentStageExecutionProof` MUST pass with zero violations
