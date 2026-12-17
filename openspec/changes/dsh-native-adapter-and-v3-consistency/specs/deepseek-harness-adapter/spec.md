## ADDED Requirements

### Requirement: DSH Host Adapter and Host Mapping
The repository SHALL provide `orbitstack-dsh/SKILL.md` as the DSH-native entry skill. It SHALL route tasks through pinned PStack and OpenSpec, map legacy `~/.gemini/ps-hub` paths to `~/.dsh/ps-hub`, and map unavailable Antigravity/Codex tool names to DSH-native equivalents or report them as unavailable.

#### Scenario: A DSH agent loads the entry skill
- **WHEN** DSH loads `orbitstack-dsh/SKILL.md`
- **THEN** the adapter SHALL identify the DSH hub, global instructions, route registry, and toolbox index
- **AND** it SHALL state both gate confirmation stops and the allowed pure read-only Investigation route
- **AND** it SHALL never claim an Antigravity-only or Codex-only tool ran

### Requirement: Idempotent DSH Global Sync
`scripts/sync-to-dsh.mjs` SHALL install the complete Single-Entry Hub into a DSH home root without modifying `.gemini` or `.codex`. It SHALL write the adapted global `AGENTS.md`, the sole model-visible entry skill, 12 user-only workflow skills, the managed skills, guards, docs, workflows, and pinned PStack mirror.

#### Scenario: First and repeated sync
- **WHEN** `syncAllToDsh(targetRoot)` runs against an empty target root
- **THEN** it SHALL return a positive update count and create the expected files
- **AND** a second run against that root SHALL return zero

#### Scenario: DSH toolbox paths resolve in the generated index
- **WHEN** the generated `ps-toolbox-index.json` is read
- **THEN** every path SHALL be rooted at `~/.dsh/ps-hub`
- **AND** it SHALL index all 20 L2 guards and the two helper entries

### Requirement: DSH Project Installer Support
Both `scripts/install-to-harness.ps1` and `scripts/install-to-harness.sh` SHALL accept `dsh` as a skill location. That path SHALL install `orbitstack-dsh` under `.dsh/skills`, use `openspec init --tools agents`, verify `openspec-*` under `.agents/skills`, install the pinned project assets, and preserve `AGENTS.md`.

#### Scenario: Install DSH into a project
- **WHEN** the PowerShell installer runs with `-SkillLocation dsh` on Windows or the shell installer runs with `--skills dsh` on Linux/macOS
- **THEN** `.dsh/skills/orbitstack-pstack-openspec/SKILL.md` SHALL exist
- **AND** `.agents/skills/openspec-*` and `.orbitstack/pstack-upstream/skills/poteto-mode/SKILL.md` SHALL exist
- **AND** `AGENTS.md` SHALL point to `.dsh/skills/orbitstack-pstack-openspec/SKILL.md`

### Requirement: Linked Single-Entry Hub Governance Corpus
Tests and the agent-lifecycle, problem-brainstorm, and problem-ledger-ruling guards SHALL evaluate detailed Axiom assertions against the linked v3.00 governance corpus (GEMINI.md plus the pstack-openspec skill, operating-invariants-full reference, and ai-harness-openspec skill), not against GEMINI.md alone. Missing corpus files SHALL be errors; all existing required-token checks SHALL remain active.

#### Scenario: Detailed axiom present only in linked hub detail
- **WHEN** a guard reads a required Axiom token from the governance corpus
- **THEN** it SHALL pass when the entry or a linked detail contains the token
- **AND** it SHALL fail when no corpus file contains the token

### Requirement: Verified v3.00 CI and OpenSpec Contracts
The CI suite SHALL run the repaired governance guards and DSH tests. The repository SHALL keep `openspec validate --all --strict` green, including the completed Purpose sections for `drawio-unified-skill` and `ps-openspec-v300`.

#### Scenario: Regression gates on a pull request
- **WHEN** a pull request runs the project CI
- **THEN** all listed static guards, including agent-lifecycle, problem-brainstorm, and problem-ruling, SHALL exit 0
- **AND** the browser-independent Node test suite listed in CI SHALL exit 0
- **AND** strict OpenSpec validation SHALL exit 0
