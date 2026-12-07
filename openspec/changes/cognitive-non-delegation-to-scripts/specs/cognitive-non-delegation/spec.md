# Specification: Cognitive Non-Delegation to Scripts

## ADDED Requirements

### Requirement: Cognitive Duties Cannot Be Delegated to Scripts
Agents SHALL NOT write scripts (including transient scratch scripts) that bulk-assign cognitive confirmation flags (`confirmedByAgent = true`, `reviewedByAgent = true`, `resolvedByAgent = true`, `approvedByAgent = true`) or hardcode cognitive approval verdicts (`status = 'CONFIRMED'`, `verdict = 'APPROVED'`) in place of genuine Agent semantic review.

#### Scenario: Script bulk-stamping Agent confirmation flags is blocked
- **WHEN** `scanScriptSubstitutingCognition` or `auditFilesForHardcoding` scans a script assigning `confirmedByAgent = true` or `reviewedByAgent = true`
- **THEN** it SHALL fail with `COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED` (Exit Code 1).

#### Scenario: Read-only extraction or format-validation script passes
- **WHEN** a script only extracts raw data, validates deterministic schemas, or surfaces conflicts for Agent review without setting Agent confirmation flags
- **THEN** `scanScriptSubstitutingCognition` SHALL pass (Exit Code 0).
