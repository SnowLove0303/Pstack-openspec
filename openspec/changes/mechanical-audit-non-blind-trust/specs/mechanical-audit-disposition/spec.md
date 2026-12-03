# Specification: Anti-Blind-Trust Verification of Mechanical Audit Results

## ADDED Requirements

### Requirement: Mandatory Code-Logic & Universality Investigation for Mechanical Audit Results
Any result from a mechanical audit script (red-light failure or green-light pass) SHALL be treated as fallible diagnostic input rather than absolute truth. Before modifying code or signing off, the Agent MUST verify the finding against actual source code logic and universality principles (Axiom 84/85), recording `codeAnchor`, `actualCodeLogicAnalysis`, `generalityAssessment`, and an explicit `disposition` (`TRUE_POSITIVE` | `FALSE_POSITIVE_STALE_MECHANICAL_RULE`).

#### Scenario: Blindly trusting or patching a mechanical finding without code-logic analysis is blocked
- **WHEN** a mechanical audit disposition record omits `actualCodeLogicAnalysis`, omits `generalityAssessment`, or sets `blindlyFollowedMechanical: true`
- **THEN** `validateMechanicalAuditDisposition` SHALL fail with `BLIND_MECHANICAL_AUDIT_TRUST_BLOCKED` (Exit Code 1).

#### Scenario: Stale mechanical rule false positive is identified without corrupting source code
- **WHEN** a mechanical audit flags a finding due to an outdated rule version, and the Agent provides `codeAnchor`, `actualCodeLogicAnalysis`, `generalityAssessment`, `disposition: 'FALSE_POSITIVE_STALE_MECHANICAL_RULE'`, and `sourceCodePatchedToAppease: false`
- **THEN** `validateMechanicalAuditDisposition` SHALL pass (Exit Code 0).

#### Scenario: Blindly patching source code to appease a false-positive mechanical rule is blocked
- **WHEN** `disposition` is `'FALSE_POSITIVE_STALE_MECHANICAL_RULE'` and `sourceCodePatchedToAppease` is `true`
- **THEN** `validateMechanicalAuditDisposition` SHALL fail with `STALE_MECHANICAL_RULE_BLIND_PATCH_BLOCKED` (Exit Code 1).
