## ADDED Requirements

### Requirement: Portability CLI Must Block Thread-Dir Project Artifacts with Exit Code 1
`scripts/check-universal-portability.mjs` SHALL enforce `THREAD_DIR_PROJECT_ARTIFACT_BLOCKED` in its CLI execution (`--check-paths` and `walkAndScan` for code/config files), exiting with code `1` when project-scoped paths target thread/session directories.

#### Scenario: CLI rejects project artifact in thread directory
- **WHEN** `node scripts/check-universal-portability.mjs --check-paths .gemini/antigravity/brain/40fda7f7-a4ec-4d3a-bec5-37d96944ac3b/report.md` is executed
- **THEN** the process SHALL exit with code `1` and print `THREAD_DIR_PROJECT_ARTIFACT_BLOCKED`.

### Requirement: Maintenance Enforcement CLI Must Block Paper-Only Ps-openspec Proposals with Exit Code 1
`scripts/check-maintenance-enforcement.mjs` (`npm run guard:maintenance`) SHALL parse `Harness Enforcement Assessment` sections in `proposal.md` and exit with code `1` (`HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED`) when any of the 4 dimensions is missing or `antiBypassLayer` is prose-only.

#### Scenario: CLI rejects paper-only proposal
- **WHEN** `node scripts/check-maintenance-enforcement.mjs --proposal <paper-only.md>` is executed
- **THEN** the process SHALL exit with code `1` and print `HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED`.

### Requirement: CI and Verify Workflow Must Run Enforcement Guards Automatically
`.github/workflows/ci.yml` and `workflows/ps-verify.md` SHALL run `guard:portability`, `guard:maintenance`, and the enforcement unit/E2E tests without manual user reminders.

#### Scenario: CI executes portability, maintenance, and E2E enforcement suites
- **WHEN** CI runs on push or pull request
- **THEN** `guard:portability`, `guard:maintenance`, and `tests/cli-enforcement-e2e.test.mjs` SHALL execute and block on any failure.
