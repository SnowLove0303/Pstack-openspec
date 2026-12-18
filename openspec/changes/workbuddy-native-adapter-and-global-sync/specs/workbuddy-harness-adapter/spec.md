## ADDED Requirements

### Requirement: WorkBuddy Host Adapter and Host Mapping
The repository SHALL provide `orbitstack-workbuddy/SKILL.md` as the WorkBuddy-native entry skill. It SHALL route tasks through pinned PStack and OpenSpec, map legacy `~/.gemini/ps-hub` paths to `~/.workbuddy/ps-hub`, map Antigravity/Codex tool names to WorkBuddy equivalents (`Skill`, `Read`, `Write`, `Edit`, `Grep`, `Glob`, `Bash`, `AskUserQuestion`, `TaskCreate`/`TaskUpdate`, `Agent`), and report unavailable capabilities honestly.

#### Scenario: A WorkBuddy agent loads the entry skill
- **WHEN** WorkBuddy loads `orbitstack-workbuddy/SKILL.md`
- **THEN** the adapter SHALL identify `~/.workbuddy/ps-hub`, `~/.workbuddy/rules/ps-openspec-global.md`, the route registry, and the toolbox index
- **AND** it SHALL state both gate confirmation stops and the allowed pure read-only Investigation route
- **AND** it SHALL never claim an Antigravity-only, Codex-only, or DSH-only tool ran

### Requirement: Idempotent WorkBuddy Global Sync
`scripts/sync-to-workbuddy.mjs` SHALL install the complete Single-Entry Hub into a WorkBuddy home root without modifying `.gemini`, `.codex`, or `.dsh`. It SHALL write the adapted global rule at `rules/ps-openspec-global.md` with `alwaysApply: true` and `enabled: true` frontmatter, the sole model-visible entry skill, 12 user-only workflow skills, the managed skills, guards, docs, workflows, and pinned PStack mirror.

#### Scenario: First and repeated sync
- **WHEN** `syncAllToWorkbuddy(targetRoot)` runs against an empty target root
- **THEN** it SHALL return a positive update count and create the expected files
- **AND** a second run against that root SHALL return zero
- **AND** the generated rule SHALL contain the WorkBuddy host banner, no `~/.gemini/` path, no model alias literals, and at most 40,000 characters

#### Scenario: WorkBuddy toolbox paths resolve in the generated index
- **WHEN** the generated `ps-toolbox-index.json` is read
- **THEN** `host` SHALL be `WorkBuddy`
- **AND** every guard and skill path SHALL resolve under `~/.workbuddy/ps-hub/`
- **AND** it SHALL index all 20 L2 guards and the two helper entries

### Requirement: WorkBuddy Project Installer Support
Both `scripts/install-to-harness.ps1` and `scripts/install-to-harness.sh` SHALL accept `workbuddy` as a skill location. That path SHALL install `orbitstack-workbuddy` under `.workbuddy/skills`, use `openspec init --tools codebuddy --no-animation`, verify `openspec-*` under `.codebuddy/skills`, install the pinned project assets, and preserve `AGENTS.md`.

#### Scenario: Install WorkBuddy into a project
- **WHEN** the PowerShell installer runs with `-SkillLocation workbuddy` on Windows or the shell installer runs with `--skills workbuddy` on Linux/macOS
- **THEN** `.workbuddy/skills/orbitstack-pstack-openspec/SKILL.md` SHALL exist
- **AND** `.codebuddy/skills/openspec-*` and `.orbitstack/pstack-upstream/skills/poteto-mode/SKILL.md` SHALL exist
- **AND** `AGENTS.md` SHALL point to `.workbuddy/skills/orbitstack-pstack-openspec/SKILL.md`

### Requirement: WorkBuddy CI and Documentation Wiring
CI SHALL run `scripts/tests/sync-to-workbuddy.test.mjs` and `scripts/tests/workbuddy-adapter.test.mjs`. The manifest SHALL declare WorkBuddy compatibility, the project graph SHALL register the adapter and tests, and README plus onboarding SHALL document the global sync and project install commands.

#### Scenario: Regression gates on a pull request
- **WHEN** a pull request runs the project CI
- **THEN** all static guards and the WorkBuddy test suites SHALL exit 0
- **AND** `openspec validate --all --strict` SHALL exit 0
