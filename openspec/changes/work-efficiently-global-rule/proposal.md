# Proposal: Embed `Work Efficiently` Batching Rule into `Ps-openspec` & Global `GEMINI.md`

## Why
Every conversation turn resends the entire conversation history. Serial one-call-per-turn tool usage, re-reading unchanged files, unchained shell checks, and piecemeal fix-one-rerun-once loops waste context and quota. At the same time, efficiency must never become an excuse to skip `Ps-openspec` gates or required checks.

## What Changes
- **Always-On Global Rule (`GEMINI.md`, <= 8192 bytes)**: Add a dedicated `## 4. Work Efficiently（批处理与零冗余铁律，Axiom 96）` section capturing the original `Work Efficiently` rules (parallelize independent search/read/edit/write calls, read substantial ranges + file top when editing, never re-read unchanged content, chain dependent shell steps with `&&` and independent checks with `;`, fix all reported errors before re-running, never skip checks/gates, and don't re-run passing tests/diffs without new edits).
- **Subagent & Constitutional Mirrors (`worker.md`, `operating-invariants-full.md`)**: Add Axiom 96 (`WORK_EFFICIENTLY_BATCHING_AXIOM`) to `operating-invariants-full.md` and `worker.md`.
- **Verification & Global Sync**: Verify `GEMINI.md <= 8192 bytes`, `guard:unslop`, `guard:single-entry-hub`, `gemini-adapter.test.mjs`, and `sync-to-global.ps1`.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability (`reachabilityPath`)**: Embedded directly in `GEMINI.md` (always-on Antigravity `<RULE[user_global]>`) and `worker.md` (Subagent/Swarm constitution).
- **Anti-Bypass (`antiBypassLayer`)**: Enforced by `guard:single-entry-hub` (8KB limit + path parity) and explicit `Ps-openspec` gate/check preservation clause (`never skip checks/gates`).
- **Cross-Harness Parity (`crossHarnessMapping`)**: Synced to Antigravity (`~/.gemini/config/GEMINI.md`, `~/.gemini/worker.md`, `~/.gemini/ps-hub/...`) and preserved for any Harness reading `GEMINI.md`/`worker.md`.
- **Falsifiable Verification (`falsifiableTest`)**: `tests/work-efficiently-rule.test.mjs` verifies all 5 `Work Efficiently` invariants and the `never skip checks/gates` boundary across `GEMINI.md`, `worker.md`, and `operating-invariants-full.md`, and `guard:single-entry-hub` verifies `GEMINI.md <= 8192` bytes.
