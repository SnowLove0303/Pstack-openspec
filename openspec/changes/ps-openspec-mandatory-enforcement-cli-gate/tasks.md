# Tasks: Real CLI & CI Wiring for Enforcement Gates

## `[ISSUE-01]` Portability CLI Thread-Dir Blocking
- [x] Extend `scripts/check-universal-portability.mjs` with `--check-paths` CLI support and `walkAndScan` thread-dir detection.

## `[ISSUE-02]` Maintenance Enforcement CLI & Verify Workflow
- [x] Create `scripts/check-maintenance-enforcement.mjs` reusing `validateHarnessEnforcementAssessment` and register `guard:maintenance` in `package.json`.
- [x] Update `.github/workflows/ci.yml` and `workflows/ps-verify.md` to run `guard:portability`, `guard:maintenance`, and enforcement tests automatically.

## `[ISSUE-03]` Subprocess Exit Code 1 E2E Falsification & Global Sync
- [x] Add `tests/cli-enforcement-e2e.test.mjs` verifying real subprocess Exit Code `1` on violations and Exit Code `0` on valid runs.
- [x] Run all tests, `guard:portability`, `guard:maintenance`, `guard:single-entry-hub`, `guard:unslop`, `openspec validate --strict`, sync globally, and push `release/ps-openspec-v3.00`.
