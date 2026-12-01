# Tasks: OrthoAudit Universal Hardening

## `[ISSUE-01]` & `[ISSUE-02]` & `[ISSUE-03]` & `[ISSUE-04]` & `[ISSUE-05]` Skill & Workflow Spec Upgrade
- [x] Update `skills/ortho-audit/SKILL.md` to add Heuristic Policy Substitution (`HEURISTIC_POLICY_SUBSTITUTION_BLOCKED`), Two-Mode Call-Chain Scope (`CALL_CHAIN_SCOPE_OMISSION_BLOCKED`), Verifier Independence (`VERIFIER_HEURISTIC_ECHO_BLOCKED`), Freshness Snapshot Lock (`AUDIT_STALE_AFTER_EDIT_BLOCKED`), and Bidirectional Adversarial Probes.
- [x] Update `workflows/ortho-audit.md` to align the slash-command workflow prompt with all 5 rules.

## `[ISSUE-02]` & `[ISSUE-04]` & `[ISSUE-05]` L2 Snapshot Guard & Unit Tests
- [x] Add `validateOrthoAuditSnapshot` to `scripts/check-blind-audit.mjs` and wire optional `trail.orthoAuditSnapshot` validation into `validateBlindAuditTrail`.
- [x] Add `tests/ortho-audit-hardening.test.mjs` covering stale post-audit edits, silent module exclusions, missing bidirectional probes, and valid pass cases.

## Verification & Global Sync
- [x] Run `node --test tests/ortho-audit-hardening.test.mjs`, `node scripts/check-single-entry-hub.mjs`, `node scripts/check-unslop-purity.mjs`, and `openspec validate ortho-audit-chain-freshness-and-heuristic-gate --strict`.
- [x] Sync to global `~/.gemini/` via `scripts/sync-to-global.ps1` and commit/push `release/ps-openspec-v3.00`.
