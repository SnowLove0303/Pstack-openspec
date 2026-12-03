# Proposal: Upgrade Axiom 97 from Text-Only Rule to L2 Static & Subprocess Exit Code 1 Enforcement

## Why
Axiom 97 (`HIGH_COHESION_LOW_COUPLING_UNIVERSALITY_AXIOM`) was previously verified only by checking that the rule text existed in `GEMINI.md`, `worker.md`, and `operating-invariants-full.md`. If an Agent ignored the rule and introduced implicit input mutations (`item._tempFlag = true`), cross-module exported function cloning (`SSOT_DUPLICATION_BLOCKED`), or direct DB imports inside `L2` core modules (`DEPENDENCY_INVERSION_VIOLATION_BLOCKED`), no L2 CLI script blocked it with Exit Code 1.

## What Changes
- **`scripts/check-anti-hardcoding.mjs`**:
  - Add `scanImplicitInputMutation(sourceCode, filePath)` (`IMPLICIT_INPUT_MUTATION_BLOCKED`).
  - Add `scanExportedFunctionCloning(fileEntries)` (`SSOT_DUPLICATION_BLOCKED`, whitelisting standard entrypoints like `runCli`/`main`/`init`).
  - Add `scanLayerDependencyInversion(sourceCode, filePath, options)` (`DEPENDENCY_INVERSION_VIOLATION_BLOCKED`).
  - Wire into `auditFilesForHardcoding` and add `--check-cohesion-coupling [dir]` CLI flag exiting `1` on any violation.
- **`tests/cohesion-coupling-l2-e2e.test.mjs` & `.github/workflows/ci.yml`**:
  - Add subprocess `spawnSync` E2E tests proving Exit Code `1` on all three violation types and Exit Code `0` on clean IoC/SSOT code; wire into CI.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability (`reachabilityPath`)**: Embedded in `GEMINI.md` + `worker.md` + `scripts/check-anti-hardcoding.mjs` (synced to `~/.gemini/ps-hub/scripts/`).
- **Anti-Bypass (`antiBypassLayer`)**: Enforced by L2 static AST/regex probes (`--git-diff` & `--check-cohesion-coupling`) returning Exit Code `1`.
- **Cross-Harness Parity (`crossHarnessMapping`)**: Works across Antigravity, Codex, and CI (`ubuntu-latest` + `windows-latest`) via Node CLI.
- **Falsifiable Verification (`falsifiableTest`)**: `tests/cohesion-coupling-l2-e2e.test.mjs` spawns real `node` subprocesses proving Exit Code `1` for implicit mutation, SSOT cloning, and L2 DB direct-import violations.
