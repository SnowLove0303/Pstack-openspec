# Specification: Cross-Batch Silent Regression Guard & `Why` Adversarial Audit

## ADDED Requirements

### Requirement: Deterministic Test-Tampering & Assertion-Weakening Guard
The L2 guard `scanTestDiffForTampering(diffText, filePath, options)` MUST inspect unified git diffs of test files and fail closed when an Agent:
1. Injects `.skip` / `.only` / `xit` / `xtest` (`TEST_TAMPERING_SKIP_OR_ONLY_BLOCKED`).
2. Weakens or deletes assertions (e.g., removing `assert*` / `expect(` without replacement, or downgrading `toEqual`/`toStrictEqual`/`deepStrictEqual` to `toBeTruthy`/`toBeDefined`/`assert.ok`) without explicit supersession authorization (`TEST_ASSERTION_WEAKENING_BLOCKED`).
3. Injects empty silent `catch {}` / `catch (_) {}` blocks in tests (`TEST_SILENT_SWALLOW_BLOCKED`).

#### Scenario: Test weakening or skip injection in git diff is blocked
- **GIVEN** a test file diff adding `test.skip(...)` or replacing `assert.deepStrictEqual(a, b)` with `assert.ok(a)`
- **WHEN** `scanTestDiffForTampering(diffText, 'tests/example.test.mjs')` runs
- **THEN** it MUST return `valid: false` with `TEST_TAMPERING_SKIP_OR_ONLY_BLOCKED` and `TEST_ASSERTION_WEAKENING_BLOCKED`.

### Requirement: Cross-Batch Scope-Drift Lock & Mandatory `Why` Adversarial Audit
`validateCrossBatchScopeAndWhyAudit({ changedFiles, authorizedPaths, whyAuditRecords })` MUST verify that:
1. Every modified source/test file outside `openspec/` belongs to `authorizedPaths` (`CROSS_BATCH_SCOPE_DRIFT_BLOCKED`).
2. Every changed file has a complete `Why` Adversarial Audit record (`linkedReqOrIssue`, `whyNecessary`, `whyNoSilentRegression`, `testIntegrityVerdict`) (`WHY_ADVERSARIAL_AUDIT_MISSING_BLOCKED`).

#### Scenario: Drive-by edit outside authorized scope or missing Why justification is blocked
- **GIVEN** `changedFiles: ['src/core.js', 'src/unrelated.js']` with `authorizedPaths: ['src/core.js']` or a `Why` record missing `whyNoSilentRegression`
- **WHEN** `validateCrossBatchScopeAndWhyAudit(...)` runs
- **THEN** it MUST return `valid: false` with `CROSS_BATCH_SCOPE_DRIFT_BLOCKED` and `WHY_ADVERSARIAL_AUDIT_MISSING_BLOCKED`.
