# Proposal: Project `AGENTS.md` Mandatory Gate & Root-Cause Anti-Hardcoding in `GEMINI.md`

## Why
Anti-hardcoding rules frequently fail to constrain Agents in new sessions because:
1. `GEMINI.md` (the only always-on global file in Antigravity) mentions Axiom 85's 4-part justification but omits the concrete **L0–L4 layering boundaries, Class A–D red/green rules, and explicit bans on business literals, heuristic guessing, L2 DB imports, cloning, and silent `catch {}`** (which were buried in on-demand docs).
2. Individual project workspaces often lack an auto-loaded `AGENTS.md` (Antigravity natively discovers `AGENTS.md` walking up from CWD to `.git` root) pinning that project's L0–L4 directory mapping and anti-hardcoding rules.

## What Changes
- **Always-On `GEMINI.md` (<= 8192 bytes)**: Tighten minor redundant phrasing to embed concrete **L0–L4 & Class A–D anti-hardcoding red lines** plus the **Mandatory Project `AGENTS.md` Pre-Check (Axiom 95)** directly in `GEMINI.md`.
- **Axiom 95 & Worker Mirror**: Document `PROJECT_AGENTS_MD_&_ROOT_ANTI_HARDCODING_AXIOM` in `operating-invariants-full.md` and `worker.md`.
- **Antigravity Native Plugin Workflows**: Update `workflows/ps-gate1.md` and `workflows/ps-explore.md` (synced to `~/.gemini/config/plugins/ps-openspec/skills/`) to check `<projectRoot>/AGENTS.md` (and check for `Agent.md`) before coding; create or supplement `AGENTS.md` with L0–L4 layering & anti-hardcoding rules.
- **L2 CLI Guard & E2E Tests**: Add `validateProjectAgentsMd(projectRoot)` and `--check-project-agents` CLI flag to `scripts/check-anti-hardcoding.mjs` (exiting `1` on `PROJECT_AGENTS_MD_MISSING_BLOCKED` / `PROJECT_AGENTS_MD_INCOMPLETE_BLOCKED`) plus real subprocess E2E tests in `tests/project-agents-and-root-anti-hardcoding.test.mjs`.
- **Workspace Proof**: Ensure `f:\Workspace\DayWork\AGENTS.md` and `ps-v3/AGENTS.md` include the L0–L4 layering & anti-hardcoding section.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability (`reachabilityPath`)**: Embedded directly in `GEMINI.md` (always-on), Antigravity plugin skills (`/ps-gate1`, `/ps-explore`), and project-root `AGENTS.md` (auto-discovered by Antigravity & Codex).
- **Anti-Bypass (`antiBypassLayer`)**: Enforced by `L2` CLI `scripts/check-anti-hardcoding.mjs --check-project-agents` (Exit Code `1`) and `check-single-entry-hub.mjs` (8KB check).
- **Cross-Harness Parity (`crossHarnessMapping`)**: Works natively in Antigravity (`GEMINI.md` + `AGENTS.md` discovery), Codex (`AGENTS.md`), and any CLI/CI runner (`guard:anti-hardcoding`).
- **Falsifiable Verification (`falsifiableTest`)**: `tests/project-agents-and-root-anti-hardcoding.test.mjs` spawns real `node` subprocesses proving Exit Code `1` when `AGENTS.md` is missing or lacks anti-hardcoding/layering rules.
