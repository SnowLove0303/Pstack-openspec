# Specification: Pstack v0.15.51 Sync & Ambition Fusion

## ADDED Requirements

### Requirement: Upstream Pstack v0.15.51 Mirror Parity
`bundle/pstack-upstream` SHALL be at version `>= 0.15.51`, containing `skills/no-prose/SKILL.md`, Lean 4 proof support in `skills/statechart/SKILL.md`, and updated `eval.md` / `poteto-help` assets.

#### Scenario: Outdated upstream mirror or missing /no-prose is blocked
- **WHEN** `checkLocalUpstreamMirror` inspects a mirror older than `0.15.51` or missing `skills/no-prose/SKILL.md`
- **THEN** it SHALL fail with `UPSTREAM_VERSION_OUTDATED` or `NO_PROSE_SKILL_MISSING` (Exit Code 1).

### Requirement: Ambition Elevation & `/no-prose` Ablation L2 Guards
`scripts/check-pstack-sync.mjs` SHALL export `validateAmbitionReframe` (requiring `altitude`, `depth`, `range`, and `outsideJudge`) and `validateNoProseAblation` (requiring `enforceableSunkToL2: true` and `bytesAfter <= bytesBefore`).

#### Scenario: Incomplete Ambition elevation or unverified prose ablation is blocked
- **WHEN** `validateAmbitionReframe` omits any of `altitude`, `depth`, `range`, or `outsideJudge`, or `validateNoProseAblation` has `enforceableSunkToL2 !== true` or `bytesAfter > bytesBefore`
- **THEN** they SHALL fail with `AMBITION_AXIS_INCOMPLETE_BLOCKED` or `NO_PROSE_ABLATION_UNVERIFIED_BLOCKED` (Exit Code 1).
