# Tasks: Ps-openspec Maintenance Harness-Enforcement Judgment

## `[ISSUE-01]` Protocol, Axiom 93 & Maintenance Skill Upgrade
- [x] Add Axiom 93 (`HARNESS_ENFORCEMENT_REALISM_BEFORE_RULE_CHANGE_AXIOM`) to `skills/pstack-openspec/references/operating-invariants-full.md`.
- [x] Update `skills/pstack-openspec/references/recursive-self-improvement-protocol.md` and `skills/pstack-openspec/SKILL.md` with the mandatory 4-Question Harness Enforcement Assessment.

## `[ISSUE-01]` L2 Guard & Unit Tests
- [x] Add `validateHarnessEnforcementAssessment` to `scripts/check-problem-brainstorm.mjs` (`HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED`).
- [x] Add `tests/harness-enforcement-assessment.test.mjs` covering paper-rule-only rejection, missing cross-harness/falsifiable fields, and valid multi-layer enforcement pass.

## Verification & Global Sync
- [x] Run `node --test tests/harness-enforcement-assessment.test.mjs`, `node scripts/check-single-entry-hub.mjs`, `node scripts/check-unslop-purity.mjs`, and `openspec validate ps-openspec-harness-enforcement-judgment --strict`.
- [x] Sync to global `~/.gemini/` via `scripts/sync-to-global.ps1` and commit/push `release/ps-openspec-v3.00`.
