## ADDED Requirements

### Requirement: Heuristic Policy Substitution Rejection
`OrthoAudit` SHALL reject any `[Engine Core]` condition that replaces literal wordlists with surface-feature heuristics (such as punctuation endings, string length caps, or line-count thresholds) to infer domain/semantic roles, classifying it as `HEURISTIC_POLICY_SUBSTITUTION_BLOCKED` unless proven to be a protocol/structural invariant or delegated to L1 policy/authoritative physical anchors.

#### Scenario: Surface heuristic replacing literal wordlist
- **WHEN** `[Engine Core]` removes a domain wordlist and introduces `endsWith(':') && text.length <= 45` to classify subheaders
- **THEN** `OrthoAudit` SHALL classify the change as `HEURISTIC_POLICY_SUBSTITUTION_BLOCKED` (Critical) and require L1 policy delegation or authoritative physical/schema anchoring.

### Requirement: Call-Chain Scope Completeness and Zero Silent Exclusion
`OrthoAudit` SHALL enforce explicit scope selection (`incremental` covering `git diff` plus direct upstream producers and downstream consumers, or `full-chain` expanding from live entry points) and SHALL forbid silently excluding active legacy or adapter modules without dead-code zero-reference proof or explicit user approval (`CALL_CHAIN_SCOPE_OMISSION_BLOCKED`).

#### Scenario: Active upstream adapter excluded during full-chain audit
- **WHEN** an audit claims `full-chain` coverage while silently omitting an active upstream adapter module reachable from production entry points
- **THEN** `OrthoAudit` SHALL block approval with `CALL_CHAIN_SCOPE_OMISSION_BLOCKED`.

### Requirement: Verifier Independence Against Heuristic Echoing
`OrthoAudit` SHALL verify that mechanical auditors and test verifiers do not mirror the same surface-feature heuristics used by the implementation under test (`VERIFIER_HEURISTIC_ECHO_BLOCKED`).

#### Scenario: Verifier mirrors generator heuristic
- **WHEN** both the editor and mechanical audit script rely on identical surface-feature guessing instead of an independent Schema, physical standard, or real-artifact truth source
- **THEN** `OrthoAudit` SHALL block with `VERIFIER_HEURISTIC_ECHO_BLOCKED`.

### Requirement: Post-Audit Freshness Lock
`OrthoAudit` reports and optional L2 trail snapshots SHALL record the audited `git HEAD` and working-tree state; any subsequent source edit after `APPROVED` SHALL invalidate the prior verdict (`AUDIT_STALE_AFTER_EDIT_BLOCKED`) until re-audited.

#### Scenario: Source modified after OrthoAudit approval
- **WHEN** source files are edited after an `OrthoAudit` `APPROVED` snapshot
- **THEN** the prior approval SHALL be treated as stale (`AUDIT_STALE_AFTER_EDIT_BLOCKED`) and require re-audit before delivery.

### Requirement: Bidirectional Adversarial Falsification Probes
`OrthoAudit` Step 3 SHALL require both False-Positive ("surface feature present, semantic role absent") and False-Negative ("semantic role present, surface feature absent") counter-example probes for retained conditional/rule branches.

#### Scenario: Counter-example falsifies retained heuristic
- **WHEN** a retained condition fails either a False-Positive or False-Negative probe
- **THEN** `OrthoAudit` SHALL reject the condition as non-universal.
