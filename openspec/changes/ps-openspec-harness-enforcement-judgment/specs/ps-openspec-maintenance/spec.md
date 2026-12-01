## ADDED Requirements

### Requirement: Mandatory 4-Question Harness Enforcement Assessment on Ps-openspec Maintenance
Every maintenance change to `Ps-openspec` rules, skills, workflows, or guards SHALL evaluate and document how the change effectively constrains Agent behavior in Antigravity and any target Agent Harness across four dimensions: `reachabilityPath`, `antiBypassLayer`, `crossHarnessMapping`, and `falsifiableTest`.

#### Scenario: Paper-rule-only change rejected
- **WHEN** a `Ps-openspec` maintenance change adds a rule only as passive prose without guaranteed entrypoint reachability or an L1/L2/Workflow enforcement anchor
- **THEN** `validateHarnessEnforcementAssessment` SHALL fail with `HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED`.

#### Scenario: Multi-layer enforced change accepted
- **WHEN** a `Ps-openspec` maintenance change provides entrypoint reachability, an L1/L2/Workflow/Hook enforcement mechanism, cross-harness mapping, and a falsifiable verification test
- **THEN** `validateHarnessEnforcementAssessment` SHALL pass with zero violations.
