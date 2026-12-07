# Specification: Universal Policy-Decoupling, Anti-Silent-Fallback & Aggregated Diagnostics

## ADDED Requirements

### Requirement: Zero Explicit L1 Policy Pointers in L2 Core
L2 generic modules SHALL consume L1 policies through generic rule interpreters or operator dispatch tables and SHALL NOT branch on explicit L1 rule-name pointers (e.g., `if (policy.section2FixRule)`).

#### Scenario: Explicit L1 policy-name pointer in L2 is blocked
- **WHEN** `scanPolicyPointerCoupling` detects conditional branching on named `policy.<specificRule>` / `l1Policy.<specificRule>` properties
- **THEN** it SHALL fail with `L2_TO_L1_POLICY_POINTER_BLOCKED` (Exit Code 1).

### Requirement: Fail-Closed Parameter Access (No Silent Magic-Number Fallbacks)
L2 modules SHALL NOT silently fall back to magic numeric defaults (e.g., `indentDxa || 500`, `rowHeight ?? 420`) when topology or contract parameters are missing.

#### Scenario: Silent numeric fallback default is blocked
- **WHEN** `scanSilentNumericFallbackDefaults` detects `|| <magic_number>` or `?? <magic_number>` on layout/topology/contract parameter reads
- **THEN** it SHALL fail with `SILENT_FALLBACK_DEFAULT_BLOCKED` (Exit Code 1).

### Requirement: Aggregated Multi-Error Pre-Flight Diagnostics
Pre-flight and validation pipelines SHALL collect and report all detected violations in one aggregated diagnostic payload (`mode: 'AGGREGATED_ALL'`) rather than aborting on the first error.

#### Scenario: Single-error fail-fast diagnostic report is blocked
- **WHEN** `validateAggregatedDiagnostics` receives a report with `mode !== 'AGGREGATED_ALL'` or missing structured `items`
- **THEN** it SHALL fail with `SINGLE_ERROR_FAIL_FAST_DIAGNOSTIC_BLOCKED` (Exit Code 1).
