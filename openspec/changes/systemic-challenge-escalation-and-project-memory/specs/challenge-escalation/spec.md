## ADDED Requirements

### Requirement: Systemic Escalation on User Questions, Challenges, or Anger
Whenever a user asks a probing question, raises a challenge, or expresses frustration/anger, agents MUST treat it as a systemic/universal problem signal rather than an isolated single-point issue, perform a universal "Why" root-cause analysis, sweep analogous sites, implement recurrence prevention, audit every item individually, and persist the lesson into project memory.

#### Scenario: Missing universal Why, item-by-item audit, or project memory is blocked
- **WHEN** an agent handles a user challenge or frustration signal without recording universal `whyRootCause`, `recurrencePrevention`, `itemizedAuditResults`, or `projectMemoryPersisted`
- **THEN** `validateChallengeEscalationAndMemory` MUST block completion with `SYSTEMIC_WHY_OR_AUDIT_MISSING_BLOCKED` or `PROJECT_MEMORY_PERSISTENCE_MISSING_BLOCKED`

#### Scenario: Complete systemic escalation and project memory passes
- **WHEN** the agent records the universal Why root cause, analogous sweep/prevention, itemized audit results, and persisted project memory path
- **THEN** validation MUST pass with zero violations
