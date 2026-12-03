# Specification: Stronger Cognitive Audit Enforcement & Anti-Forgery Hard Gates

## ADDED Requirements

### Requirement: Anti-Bulk-Forged Cognitive Approval Gate
Any cognitive approval submission SHALL be rejected if it exhibits bulk-forged boilerplate confirmation (such as `>= 5` items sharing an identical generic note without itemized semantic rationales, or loop-script-forged approval flags) or leaves flagged semantic conflicts without a concrete decision rationale.

#### Scenario: Bulk loop-forged approval is blocked
- **WHEN** `validateCognitiveApprovalAuthenticity` receives `>= 5` items with identical boilerplate `note` values or `generatedByLoopScript: true`
- **THEN** it SHALL fail with `BULK_FORGED_COGNITIVE_APPROVAL_BLOCKED` (Exit Code 1).

#### Scenario: Unresolved semantic conflict without rationale is blocked
- **WHEN** an item has `hasSemanticConflict: true` and an empty `decisionRationale`
- **THEN** `validateCognitiveApprovalAuthenticity` SHALL fail with `UNRESOLVED_SEMANTIC_CONFLICT_BLOCKED` (Exit Code 1).

### Requirement: Prep-Script Output Cannot Satisfy Cognitive Audit Handoff
In `validateAgentHandoffStateMachine`, completing a mechanical preparation/export script (`action: 'PREP_SCRIPT_COMPLETED'` or `onlyPrepReportGenerated: true`) while in `AWAITING_CALLER_COGNITIVE_ACTION` MUST NOT transition the state machine to `PASSED`.

#### Scenario: Prep-only completion attempt is blocked
- **WHEN** `validateAgentHandoffStateMachine` is in `AWAITING_CALLER_COGNITIVE_ACTION` and receives `action: 'PREP_SCRIPT_COMPLETED'` or `onlyPrepReportGenerated: true`
- **THEN** it SHALL fail with `PREP_ARTIFACT_NOT_AUDIT_COMPLETION_BLOCKED` (Exit Code 1).

### Requirement: Output Artifact Regeneration Freshness & Open-Issue Delivery Block
In `validateBlindAuditTrail`, if output deliverables were regenerated after the last audit (`auditedArtifactDigest !== outputArtifactDigest` or `regeneratedAfterAudit: true`), or if `openIssueIds` is non-empty, the audit trail MUST fail.

#### Scenario: Stale audit after deliverable regeneration is blocked
- **WHEN** `validateBlindAuditTrail` receives `regeneratedAfterAudit: true` or mismatched `auditedArtifactDigest` and `outputArtifactDigest`
- **THEN** it SHALL fail with `ARTIFACT_REGENERATION_AUDIT_STALE_BLOCKED` (Exit Code 1).

#### Scenario: Delivery with unresolved open issues is blocked
- **WHEN** `validateBlindAuditTrail` receives non-empty `openIssueIds`
- **THEN** it SHALL fail with `UNRESOLVED_LEDGER_ITEMS_BEFORE_DELIVERY_BLOCKED` (Exit Code 1).
