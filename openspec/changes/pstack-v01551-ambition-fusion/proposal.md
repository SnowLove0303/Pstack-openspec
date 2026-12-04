# Proposal: Sync Pstack Upstream v0.15.51 & Fuse `/no-prose`, Lean 4 `/statechart`, and `Ambition` Framework

## Why
Upstream `cursor/plugins/pstack` has evolved from `0.15.48` (`9e278fe`) to `0.15.51` (`aa9d1df`), adding:
- `/no-prose`: auditing unstructured agent-facing prose, sinking enforceable rules to code/types/lints/tests, and pruning remaining text via blinded ablation;
- Lean 4 formal proof compilation in `/statechart` (`4d5593e`);
- Updated `eval.md` playbook controls and `/reframe` recipes (`aa9d1df`).

Additionally, combining Pstack's execution rigor with the `Ambition` elevation framework (`Altitude / Depth / Range + Outside Judge`) strengthens Step 0 / `/reframe` against narrow local-patch requests.

## 1:1 Requirement Traceability Matrix (RTM)
- **REQ-01**: Sync `bundle/pstack-upstream` from `v0.15.48` (`9e278fe`) to `v0.15.51` (`aa9d1df`), including `/no-prose`, Lean 4 `/statechart`, updated `eval.md`, `poteto-help`, and `plugin.json`.
- **REQ-02**: Fuse `/no-prose`, `Ambition` (`Altitude / Depth / Range + Outside Judge`), and Lean 4 `/statechart` into `Ps-openspec` via `docs/pstack-openspec-route-map.json` (`companionSkills`, keeping `routes.length === 23`), `workflows/no-prose.md`, `workflows/ps-guide.md`, and L2 validators in `scripts/check-pstack-sync.mjs`.
- **PROPOSAL-01**: Expose `/no-prose` as a first-class slash command (`workflows/no-prose.md`) synced to Antigravity plugin skills.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability**: Synced via `scripts/sync-to-global.ps1` (`bundle/pstack-upstream`, `pstack-openspec-route-map.json`, `workflows/no-prose.md`, `scripts/check-pstack-sync.mjs`).
- **Anti-Bypass**: `scripts/check-pstack-sync.mjs` (`npm run guard:pstack-sync`) enforces `MIN_UPSTREAM_VERSION = '0.15.51'`, `NO_PROSE_SKILL_MISSING`, `AMBITION_AXIS_INCOMPLETE_BLOCKED`, and `NO_PROSE_ABLATION_UNVERIFIED_BLOCKED` (Exit Code 1).
- **Cross-Harness**: Pure Node.js ESM L2 guard + `pstack-openspec-route-map.json` + Markdown slash command across Antigravity, Codex, and CI.
- **Falsifiable**: `tests/pstack-v01551-ambition-fusion.test.mjs` proves Exit Code 1 rejection on outdated upstream version, incomplete `Ambition` axes, or unverified `/no-prose` ablation, and Exit Code 0 on compliant records.
