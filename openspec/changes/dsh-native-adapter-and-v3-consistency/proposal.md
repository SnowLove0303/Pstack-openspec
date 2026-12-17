# Proposal: DeepSeek Harness Native Adapter and v3.00 Consistency

## Why

The v3.00 release already moved detailed governance rules into the Single-Entry Hub, but its CI tests, three additional guards, and two archived specs still assume the pre-v3 250 KB `GEMINI.md`. The release also has no native DeepSeek Harness (DSH) adapter, global sync, or project installer path, so DSH users must depend on an ad hoc local adapter.

User request (verbatim): `你去做适配性优化并推送PR`.

## What Changes

- Add `orbitstack-dsh/SKILL.md` as the DSH host adapter with explicit path and tool mappings.
- Add `scripts/sync-to-dsh.mjs` and a PowerShell wrapper for idempotent global installation under `~/.dsh`.
- Extend both project installers with `-SkillLocation dsh` / `--skills dsh`, installing the DSH adapter under `.dsh/skills`, using the OpenSpec `agents` toolset, and preserving project instructions.
- Make the five failing CI test assertions and the three failing governance guards evaluate the linked Single-Entry Hub governance corpus instead of requiring detailed axioms inside the compact `GEMINI.md`.
- Replace obsolete phrase checks with current v3.00 canonical wording that is present in the linked hub details.
- Complete the two `TBD` Purpose sections so `openspec validate --all --strict` passes.
- Extend the toolbox index to all 20 L2 guards plus the two helpers, update DSH documentation and manifest metadata, and wire the repaired guards, DSH tests, and strict OpenSpec validation into CI.

## Capabilities

### New Capabilities
- `deepseek-harness-adapter`: DSH host mapping, single-entry global sync, user-invocable workflows, project installer support, and verification of the v3.00 governance corpus.

### Modified Capabilities
- None.

## Impact

- New: `orbitstack-dsh/`, `scripts/sync-to-dsh.mjs`, `scripts/sync-to-dsh.ps1`, `scripts/governance-corpus.mjs`, and DSH test suites.
- Updated: `scripts/sync-to-global.mjs`, `scripts/install-to-harness.ps1`, `scripts/install-to-harness.sh`, three governance guards, their parity tests, `scripts/tests/gemini-adapter.test.mjs`, `docs/toolbox-index.json`, CI, manifest, README, and onboarding.
- Existing Antigravity, Codex, Claude Code, and Cursor installations keep their current layout and behavior.
