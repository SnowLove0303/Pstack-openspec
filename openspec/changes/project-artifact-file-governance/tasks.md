# Tasks: Universal Project Artifact File Governance

## `[ISSUE-01]` & `[ISSUE-02]` Constitutional Mirrors (Axiom 94)
- [x] Add Axiom 94 (`PROJECT_ARTIFACT_IN_REPO_ONLY_AXIOM`) to `skills/pstack-openspec/references/operating-invariants-full.md`.
- [x] Embed the file governance rule in `GEMINI.md` (staying <= 8192 bytes) and `worker.md`.

## `[ISSUE-01]` & `[ISSUE-02]` L2 Guard & Unit Tests
- [x] Add `validateProjectArtifactPlacement` (`THREAD_DIR_PROJECT_ARTIFACT_BLOCKED`) to `scripts/check-universal-portability.mjs`.
- [x] Add `tests/file-governance-placement.test.mjs` covering thread-dir blocking, project-dir pass, and non-project ephemeral scratch exemption.

## Verification & Global Sync
- [x] Run `node --test tests/file-governance-placement.test.mjs`, `node scripts/check-single-entry-hub.mjs`, `node scripts/check-unslop-purity.mjs`, `node scripts/check-universal-portability.mjs`, and `openspec validate project-artifact-file-governance --strict`.
- [x] Sync to global `~/.gemini/` via `scripts/sync-to-global.ps1` and commit/push `release/ps-openspec-v3.00`.
