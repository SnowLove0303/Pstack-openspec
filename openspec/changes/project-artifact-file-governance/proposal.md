# Proposal: Universal Project Artifact File Governance (No Thread-Dir Leakage)

## Why
Agents frequently write project-related outputs (audit reports, design docs, helper scripts, exported deliverables, or repository clones) into conversation/thread directories (such as `.gemini/antigravity/brain/<conversation-id>/`) instead of structured directories inside the target project workspace. This causes asset loss across sessions and breaks Git/project governance.

## What Changes
- **Axiom 94 (`PROJECT_ARTIFACT_IN_REPO_ONLY_AXIOM`)**: Add to `skills/pstack-openspec/references/operating-invariants-full.md`, `GEMINI.md` (within 8192-byte limit), and `worker.md`.
- **L2 Placement Guard**: Add `validateProjectArtifactPlacement(entries)` in `scripts/check-universal-portability.mjs` to reject project-related outputs placed in thread/session directories (`THREAD_DIR_PROJECT_ARTIFACT_BLOCKED`) while allowing non-project ephemeral conversation scratch.
- **Unit Tests**: Add `tests/file-governance-placement.test.mjs`.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability (`reachabilityPath`)**: Placed directly in `GEMINI.md` (always-on Antigravity hub) and `worker.md` (Subagent/Swarm constitution).
- **Anti-Bypass (`antiBypassLayer`)**: Enforced by `L2` guard `validateProjectArtifactPlacement` in `scripts/check-universal-portability.mjs` (`THREAD_DIR_PROJECT_ARTIFACT_BLOCKED`) plus `check-single-entry-hub.mjs` 8KB check.
- **Cross-Harness Parity (`crossHarnessMapping`)**: Covers Antigravity (`brain/<id>/`), Claude/Codex/OpenCode session dirs, and CLI portability checks.
- **Falsifiable Verification (`falsifiableTest`)**: `tests/file-governance-placement.test.mjs` proves project outputs targeting thread/brain dirs fail with `THREAD_DIR_PROJECT_ARTIFACT_BLOCKED`.
