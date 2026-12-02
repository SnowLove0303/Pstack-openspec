## ADDED Requirements

### Requirement: Project `AGENTS.md` Mandatory Pre-Check and Anti-Hardcoding Lock
Every project-scoped task SHALL verify that `<projectRoot>/AGENTS.md` exists (checking `Agent.md` as well to avoid split configs) and explicitly encodes L0–L4 layering boundaries, Class A–D mutation rules, and anti-hardcoding prohibitions.

#### Scenario: Missing project AGENTS.md fails CLI check with Exit Code 1
- **WHEN** `node scripts/check-anti-hardcoding.mjs --check-project-agents <dir-without-agents>` runs
- **THEN** the process SHALL exit with code `1` and report `PROJECT_AGENTS_MD_MISSING_BLOCKED`.

#### Scenario: Project AGENTS.md missing layering or anti-hardcoding rules fails with Exit Code 1
- **WHEN** `node scripts/check-anti-hardcoding.mjs --check-project-agents <dir-with-incomplete-agents>` runs
- **THEN** the process SHALL exit with code `1` and report `PROJECT_AGENTS_MD_INCOMPLETE_BLOCKED`.

#### Scenario: Compliant project AGENTS.md passes with Exit Code 0
- **WHEN** `<projectRoot>/AGENTS.md` defines L0–L4 layering, Class A–D boundaries, and anti-hardcoding rules
- **THEN** `node scripts/check-anti-hardcoding.mjs --check-project-agents <projectRoot>` SHALL exit with code `0`.

### Requirement: Always-On `GEMINI.md` Must Enforce Concrete Layering and Anti-Hardcoding Red Lines
`GEMINI.md` (within 8192 bytes) SHALL explicitly state L0–L4 layering, Class A–D source mutation boundaries, bans on business literals, heuristic guessing, L2 DB direct imports, cloning, and silent `catch {}`, plus the mandatory project `AGENTS.md` pre-check.

#### Scenario: GEMINI.md stays within 8KB and retains all invariants
- **WHEN** `npm run guard:single-entry-hub` and `scripts/tests/gemini-adapter.test.mjs` run
- **THEN** both SHALL pass with Exit Code `0`.
