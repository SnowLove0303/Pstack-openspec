# Design: Real CLI & CI Wiring for Enforcement Gates

## Architecture
1. **`scripts/check-universal-portability.mjs`**:
   - Add `--check-paths <csv>` CLI flag calling `validateProjectArtifactPlacement` and exiting `1` on violation.
   - In `walkAndScan`, check non-test/non-doc executable files (`.js`, `.mjs`, `.ts`, `.py`, `.sh`, `.ps1`, `.json`, `.yml`) for `THREAD_DIR_PATTERNS` leakage (excluding `check-universal-portability.mjs` itself).
2. **`scripts/check-maintenance-enforcement.mjs`**:
   - Parse `## Harness Enforcement Assessment` from a given `--proposal <file>` or scan active `openspec/changes/*/proposal.md` that declare it, calling `validateHarnessEnforcementAssessment` from `check-problem-brainstorm.mjs` and exiting `1` on violation.
3. **`package.json` & `.github/workflows/ci.yml` & `workflows/ps-verify.md`**:
   - Register `guard:maintenance` in `package.json`, run `guard:portability` + `guard:maintenance` + new test suites in `.github/workflows/ci.yml`, and add mandatory Axiom 93 verification output in `workflows/ps-verify.md`.
4. **Falsification E2E (`tests/cli-enforcement-e2e.test.mjs`)**:
   - Use `node:child_process` (`spawnSync`) to prove Exit Code `1` on real CLI invocations for both violations and Exit Code `0` on valid runs.
