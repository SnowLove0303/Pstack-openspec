# Design: Project `AGENTS.md` & Root-Cause Anti-Hardcoding

## Architecture
1. **Always-On Global Layer (`GEMINI.md`, `worker.md`, `operating-invariants-full.md`)**:
   - Compress redundant phrases in `GEMINI.md` to fit concrete L0–L4 + Class A–D + Anti-Hardcoding + Project `AGENTS.md` pre-check (Axiom 95) while remaining <= 8192 bytes and passing `gemini-adapter.test.mjs`.
2. **Antigravity Native Plugin Workflows (`workflows/ps-gate1.md`, `workflows/ps-explore.md`)**:
   - Instruct Step 0 / Step 1 to check `<projectRoot>/AGENTS.md` (and detect legacy `Agent.md`) first and enforce creating/updating `AGENTS.md` with L0–L4 & anti-hardcoding rules.
3. **L2 Guard (`scripts/check-anti-hardcoding.mjs`)**:
   - Export `validateProjectAgentsMd(projectRoot)` and add `--check-project-agents [dir]` CLI mode exiting `1` on missing/incomplete `AGENTS.md`.
4. **Tests & Workspace Sync**:
   - Add `tests/project-agents-and-root-anti-hardcoding.test.mjs` with subprocess Exit Code `1` / `0` tests, update `ps-v3/AGENTS.md` and `f:\Workspace\DayWork\AGENTS.md`, and sync globally via `sync-to-global.ps1`.
