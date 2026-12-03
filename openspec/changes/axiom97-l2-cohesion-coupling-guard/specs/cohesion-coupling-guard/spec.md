## ADDED Requirements

### Requirement: L2 Guard Must Detect Implicit Input Mutation, Exported Function Cloning, and L2 DB Direct Imports
`scripts/check-anti-hardcoding.mjs` SHALL detect `IMPLICIT_INPUT_MUTATION_BLOCKED`, `SSOT_DUPLICATION_BLOCKED`, and `DEPENDENCY_INVERSION_VIOLATION_BLOCKED` via exported validators and `--check-cohesion-coupling` / `--git-diff` CLI modes, exiting with code `1` on any violation.

#### Scenario: Implicit input mutation triggers Exit Code 1
- **WHEN** a source file assigns `item._tempFlag = true`
- **THEN** `--check-cohesion-coupling` SHALL exit with code `1` and emit `IMPLICIT_INPUT_MUTATION_BLOCKED`.

#### Scenario: Cross-module exported function cloning triggers Exit Code 1
- **WHEN** two non-test modules export `export function normalizeRecord`
- **THEN** `--check-cohesion-coupling` SHALL exit with code `1` and emit `SSOT_DUPLICATION_BLOCKED`.

#### Scenario: L2 core module importing DB triggers Exit Code 1
- **WHEN** a file under `core/` imports `./user-config-db.js` or `better-sqlite3`
- **THEN** `--check-cohesion-coupling` SHALL exit with code `1` and emit `DEPENDENCY_INVERSION_VIOLATION_BLOCKED`.
