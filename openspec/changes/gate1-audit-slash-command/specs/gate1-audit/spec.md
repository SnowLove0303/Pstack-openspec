# Specification: `/gate1-audit` Anti-Evaporation & Gate 1 Itemized Audit

## ADDED Requirements

### Requirement: Mandatory Gate 1 Baseline & Verbatim Prompt Reload
When `/gate1-audit` is invoked, the Agent MUST reload the Gate 1 baseline `.md` document (`gate1DocReloaded: true`) and all verbatim user prompts from initial to latest turns (`rawUserPromptsReloaded: true`).

#### Scenario: Missing baseline or prompt reload is blocked
- **WHEN** `validateGate1Audit` receives `gate1DocReloaded: false` or `rawUserPromptsReloaded: false`
- **THEN** it SHALL fail with `GATE1_BASELINE_RELOAD_MISSING_BLOCKED` (Exit Code 1).

### Requirement: Zero-Evaporation 1:1 Itemized Resolution Verification
Every item ID in `gate1ItemIds` MUST appear in `auditedItems` with status `resolved` (and non-empty `observedEvidence`) or `waived` (and non-empty `waiverRationale`).

#### Scenario: Evaporated or unresolved Gate 1 item is blocked
- **WHEN** any `gate1ItemIds` entry is missing from `auditedItems` or has status `unresolved`/`pending` or lacks `observedEvidence`
- **THEN** `validateGate1Audit` SHALL fail with `GATE1_ITEM_EVAPORATION_BLOCKED` or `GATE1_AUDIT_UNRESOLVED_ITEMS_BLOCKED` (Exit Code 1).

#### Scenario: Complete 1:1 itemized audit passes
- **WHEN** both baseline and verbatim prompts are reloaded and 100% of `gate1ItemIds` are verified with `resolved` + `observedEvidence` (or `waived` + `waiverRationale`)
- **THEN** `validateGate1Audit` SHALL pass (Exit Code 0).
