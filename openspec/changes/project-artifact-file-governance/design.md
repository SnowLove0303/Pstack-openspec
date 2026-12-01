# Design: Universal Project Artifact Placement Governance

## Architecture
1. **Always-On Hub & Worker Mirrors (`GEMINI.md`, `worker.md`, `operating-invariants-full.md`)**:
   - Tighten redundant wording in `GEMINI.md` to stay comfortably under 8192 bytes while embedding the universal file governance rule (Axiom 94).
   - Mirror the rule in `worker.md` and document full details in `operating-invariants-full.md`.
2. **L2 Guard (`scripts/check-universal-portability.mjs`)**:
   - Export `validateProjectArtifactPlacement(entries)` detecting thread/session directory patterns (e.g., `/brain/[0-9a-f-]{8,}/`, `/.system_generated/`, `/.codex/sessions/`, `/.claude/projects/`) for any entry where `projectScoped !== false`.
3. **Sync**:
   - Sync via `scripts/sync-to-global.ps1` so `GEMINI.md`, `worker.md`, `operating-invariants-full.md`, and `check-universal-portability.mjs` are immediately active globally.
