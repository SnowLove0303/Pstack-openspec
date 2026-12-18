# Proposal: WorkBuddy Native Adapter and Global Single-Entry Hub Sync

## Why

Ps-openspec v3.00 ships native adapters for Antigravity, Codex, and DeepSeek Harness, but WorkBuddy users have no native adapter, global sync, or project installer path. WorkBuddy loads always-on user rules from `~/.workbuddy/rules/*.md` and discovers user skills from `~/.workbuddy/skills/`, so it cannot reuse the Antigravity `~/.gemini` layout or the DSH `~/.dsh` layout.

User request (verbatim): `https://github.com/SnowLove0303/Pstack-openspec/tree/release/ps-openspec-v3.00 去部署这套体系，并针对Workbuddy做全局适配后提交PR，然后全局运用这套体系`.

## What Changes

- Add `orbitstack-workbuddy/SKILL.md` as the WorkBuddy host adapter with explicit path and tool mappings.
- Add `scripts/sync-to-workbuddy.mjs` and a PowerShell wrapper for idempotent global installation under `~/.workbuddy` (or `$WORKBUDDY_HOME`), writing `rules/ps-openspec-global.md` with `alwaysApply: true`, the sole model-visible entry skill, 12 user-only workflow skills, the hub, toolbox index, route registry, and pinned PStack mirror without touching `.gemini`, `.codex`, or `.dsh`.
- Extend both project installers with `-SkillLocation workbuddy` / `--skills workbuddy`, installing the WorkBuddy adapter under `.workbuddy/skills`, using `openspec init --tools codebuddy --no-animation` for `.codebuddy/skills/openspec-*`, preserving `AGENTS.md`, and including `workbuddy` in `all`.
- Add WorkBuddy sync and installer tests, document the paths and commands in README and onboarding, declare WorkBuddy compatibility in the release manifest, register the adapter and tests in the project graph, and run the new tests in CI.

## Capabilities

### New Capabilities

- `workbuddy-harness-adapter`: WorkBuddy host mapping, single-entry global sync, user-invocable workflow skills, project installer support, and verification of the v3.00 hub assets.

### Modified Capabilities

- None.

## Impact

- New: `orbitstack-workbuddy/`, `scripts/sync-to-workbuddy.mjs`, `scripts/sync-to-workbuddy.ps1`, `scripts/tests/sync-to-workbuddy.test.mjs`, `scripts/tests/workbuddy-adapter.test.mjs`, and this OpenSpec change.
- Updated: `package.json`, `scripts/install-to-harness.ps1`, `scripts/install-to-harness.sh`, `.github/workflows/ci.yml`, `.harness/project-graph.json`, `bundle/orbitstack-ps-openspec/manifest.json`, `README.md`, and `AGENT_ONBOARDING.md`.
- Existing Antigravity, Codex, Claude Code, Cursor, and DSH installations keep their current layout and behavior.

## Harness Enforcement Assessment (Axiom 93)

- **Reachability**: Enforced at the always-loaded WorkBuddy user rule `~/.workbuddy/rules/ps-openspec-global.md` (`alwaysApply: true`, capped at 40,000 characters by `buildWorkbuddyGlobalInstructions`), generated from the 8 KiB `GEMINI.md` single-entry switch, and reinforced by the sole model-visible skill `~/.workbuddy/skills/orbitstack-pstack-openspec/SKILL.md`.
- **Anti-Bypass**: L2 deterministic builder validation in `scripts/sync-to-workbuddy.mjs` throws on unexpected source shapes or legacy `~/.gemini` paths; `scripts/tests/sync-to-workbuddy.test.mjs` and `scripts/tests/workbuddy-adapter.test.mjs` assert the generated rule, toolbox index, workflow skills, and project install layout; CI runs both suites alongside all static guards.
- **Cross-Harness**: WorkBuddy mapping lives only in the L3 boundary adapter (`orbitstack-workbuddy/SKILL.md`, `scripts/sync-to-workbuddy.mjs`, and the two installers); the shared `GEMINI.md`, skills, guards, and route registry stay host-neutral and existing DSH/Antigravity/Codex paths are regression-tested.
- **Falsifiable**: Unit tests fail with Exit Code 1 when `GEMINI.md` lacks the expected title or reuse rule, when a workflow lacks frontmatter, when generated rules contain `~/.gemini` or model alias literals, or when any indexed WorkBuddy guard/skill path is missing; the project installer test fails unless `.workbuddy/skills/orbitstack-pstack-openspec/SKILL.md` and `.codebuddy/skills/openspec-propose/SKILL.md` exist.
