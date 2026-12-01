# Proposal: Real CLI & CI Wiring for Harness Enforcement & File-Governance Guards

## Why
Earlier `Axiom 93` (`validateHarnessEnforcementAssessment`) and `Axiom 94` (`validateProjectArtifactPlacement`) checks existed only as isolated exported functions tested with mock inputs, not wired into CLI entrypoints, CI, or `ps-verify`. As a result, a real violation in project files or a paper-only `Ps-openspec` rule change would still exit `0`.

## What Changes
- **Wire Axiom 94 into `scripts/check-universal-portability.mjs` CLI**:
  - Detect thread/session directory leakage in `walkAndScan` (for executable scripts/configs) and support `--check-paths <comma-separated-paths>` in `runUniversalPortabilityGuard()` exiting with code `1` (`THREAD_DIR_PROJECT_ARTIFACT_BLOCKED`).
- **Add `scripts/check-maintenance-enforcement.mjs` (`npm run guard:maintenance`)**:
  - Automatically inspect recent `Ps-openspec` maintenance changes (`openspec/changes/*/proposal.md` or `--proposal <path>`) and enforce the 4-dimension Harness Enforcement Assessment (`Reachability`, `Anti-Bypass`, `Cross-Harness`, `Falsifiable Verification`) with Exit Code `1` (`HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED`) if missing or prose-only.
- **Wire into CI & `workflows/ps-verify.md`**:
  - Add `guard:portability`, `guard:maintenance`, and the new test suites (`ortho-audit-hardening.test.mjs`, `harness-enforcement-assessment.test.mjs`, `file-governance-placement.test.mjs`) to `.github/workflows/ci.yml`.
  - Require `workflows/ps-verify.md` to output the Axiom 93 4-dimension enforcement verification table whenever `Ps-openspec` assets are modified.
- **E2E Process Exit Code 1 Falsification Tests**:
  - Add `tests/cli-enforcement-e2e.test.mjs` spawning real `node` subprocesses to prove Exit Code `1` on thread-dir leakage and paper-only proposals, and Exit Code `0` on compliant inputs.
