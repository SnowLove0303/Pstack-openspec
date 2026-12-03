# Proposal: `/gate1-audit` Anti-Evaporation & Gate 1 Itemized Audit Command

## Why
Over multi-turn tasks and debugging loops, executing Agents frequently suffer from "requirement funnel evaporation"—forgetting early items from Gate 1 or relying on memory instead of re-checking the original Gate 1 `.md` baseline and verbatim user prompts. Adding a dedicated `/gate1-audit` slash command forces the Agent to reload the Gate 1 `.md` and verbatim user instructions, then verify every single item against the final real deliverables before closing the task.

## 1:1 Requirement Traceability Matrix (RTM)
- **REQ-01**: Add a dedicated `/gate1-audit` slash command (`workflows/gate1-audit.md`) and register it in `workflows/ps-guide.md` so it syncs as an Antigravity plugin skill via `scripts/sync-to-global.mjs`.
- **REQ-02**: Require `/gate1-audit` to reload the Gate 1 baseline `.md` and verbatim user prompts (`gate1DocReloaded`, `rawUserPromptsReloaded`), blocking if omitted.
- **REQ-03**: Require item-by-item verification against every `REQ-xx` / `[ISSUE-xx]` from Gate 1 with direct observed evidence (`resolved` + `observedEvidence`, or user-approved `waived` + `waiverRationale`), blocking any evaporated or unresolved items.
- **PROPOSAL-01**: Back `/gate1-audit` with deterministic L2 validator `validateGate1Audit` in `scripts/check-problem-ledger-ruling.mjs` and falsifiable tests in `tests/gate1-audit-command.test.mjs`.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability**: Synced automatically from `workflows/gate1-audit.md` into `~/.gemini/config/plugins/ps-openspec/skills/gate1-audit/SKILL.md` via `scripts/sync-to-global.ps1` and listed in `/ps-guide`.
- **Anti-Bypass**: L2 deterministic validator `validateGate1Audit` in `scripts/check-problem-ledger-ruling.mjs` (`npm run guard:problem-ruling`) fails with `GATE1_BASELINE_RELOAD_MISSING_BLOCKED`, `GATE1_ITEM_EVAPORATION_BLOCKED`, or `GATE1_AUDIT_UNRESOLVED_ITEMS_BLOCKED` (Exit Code 1).
- **Cross-Harness**: Pure Node.js ESM L2 validator + standard Markdown slash command across Antigravity, Codex, and CI.
- **Falsifiable**: `tests/gate1-audit-command.test.mjs` proves Exit Code 1 rejection on missing baseline reload, dropped Gate 1 items, or unresolved items, and Exit Code 0 on complete 1:1 itemized resolution.
