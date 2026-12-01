## ADDED Requirements

### Requirement: Mandatory Ps-openspec Gates for Solution Design and Zero Gate Bypass
All agents MUST NOT bypass `Ps-openspec` Gate 1 and Gate 2 under any circumstances (including solution-design/planning requests, refactors, fixes, or Fast-Path abuse). The sole narrow exemption is pure read-only `Investigation` Q&A with zero file or state mutations.

#### Scenario: Bypassing Gate 1 or Gate 2 for solution design or edits is blocked
- **WHEN** a task involves solution design, planning, modification, or problem fixing and skips `gate1Confirmed` or `gate2Approved`
- **THEN** `validateZeroGateBypass` MUST block the task with `GATE_BYPASS_FORBIDDEN_BLOCKED`

#### Scenario: Read-only investigation with zero mutations or fully gated execution passes
- **WHEN** either the task is pure read-only `investigation` with zero file writes, or both `gate1Confirmed` and `gate2Approved` are explicitly satisfied
- **THEN** `validateZeroGateBypass` MUST pass with zero violations
