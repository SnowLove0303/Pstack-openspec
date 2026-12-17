# Specification: Cross-Model Zero-Downgrade Enforcement & Physical Git Hook Gate

## ADDED Requirements

### Requirement: Model-Agnostic Cold-Boot Hard Gate & Zero-Downgrade Contract
The global entry (`GEMINI.md`) and adapter (`orbitstack-gemini/SKILL.md`) MUST declare `[ALL MODELS / EXTERNAL MODELS MANDATORY]`, prohibit `edit_file`/`write_file` before checking `AGENTS.md` and Gate 1/Gate 2 confirmation, and prohibit silent workflow downgrades when an external model or alias is active (`EXTERNAL_MODEL_SILENT_DOWNGRADE_BLOCKED`).

#### Scenario: Missing cold-boot receipt or silent external-model downgrade is blocked
- **GIVEN** a cold-boot receipt with `gate1Confirmed: false` or `silentDowngradeDetected: true`
- **WHEN** `validateColdBootGateReceipt(receipt)` runs
- **THEN** it MUST return `valid: false` with `CROSS_MODEL_COLD_BOOT_BYPASS_BLOCKED` or `EXTERNAL_MODEL_SILENT_DOWNGRADE_BLOCKED`.

### Requirement: Physical Git Pre-Commit Hook Installation & Verification
`scripts/check-cross-model-enforcement.mjs` MUST support installing and verifying a `.git/hooks/pre-commit` guard in target repositories (`--install-hook <dir>`) that runs `check-anti-hardcoding.mjs --git-diff` and `check-diff-regression-and-tampering.mjs` before any commit completes.

#### Scenario: Target Git repository receives physical pre-commit hook
- **GIVEN** a Git repository directory
- **WHEN** `installGitPreCommitHook(repoDir)` runs
- **THEN** `.git/hooks/pre-commit` MUST be created with `PS-OPENSPEC_PRE_COMMIT_GUARD` invoking the L2 guards and returning non-zero on failure.
