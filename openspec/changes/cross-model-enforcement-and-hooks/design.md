# Design: Cross-Model Zero-Downgrade Enforcement & Physical Git Hook Gate

## Tri-Account Separation (Engine / Schema / Fixture)
- **L2 Engine (`scripts/check-cross-model-enforcement.mjs`)**:
  - `validateCrossModelEntryContract(geminiText, adapterText)`: Validates `[ALL MODELS / EXTERNAL MODELS MANDATORY]`, cold-boot stop-before-edit rule, and external-model `inherit`/halt fallback.
  - `validateColdBootGateReceipt(receipt)`: Validates structured cold-boot state (`modelName`, `hasReadProjectAgentsMd`, `gate1Confirmed`, `gate2Authorized`, `silentDowngradeDetected === false`).
  - `installGitPreCommitHook(targetDir)`: Idempotently installs `.git/hooks/pre-commit` invoking `check-anti-hardcoding.mjs --git-diff` and `check-diff-regression-and-tampering.mjs` (plus `openspec validate --all --strict` when `openspec/` exists).
- **L1 Schema & Governance**:
  - `GEMINI.md` (`<= 8192` bytes): Top-of-file `[ALL MODELS / EXTERNAL MODELS MANDATORY]` Cold-Boot Hard Gate.
  - `orbitstack-gemini/SKILL.md`: External & custom model parity section (`@ember` -> `inherit` fallback, never unguarded bypass).
  - `skills/pstack-openspec/references/operating-invariants-full.md`: Axiom 102 `CROSS_MODEL_ZERO_DOWNGRADE_&_PHYSICAL_HOOK_ENFORCEMENT_AXIOM`.
  - `scripts/install-to-harness.ps1` & `.sh`: Add `-InstallGitHook` / `--install-hook` support.
  - `package.json`, `docs/toolbox-index.json`, `scripts/sync-to-global.mjs`: Register `guard:cross-model` and sync globally.
- **Fixture & Verification (`tests/cross-model-enforcement.test.mjs`)**:
  - Positive/negative tests for cold-boot receipt, entry contract, and temp Git repo hook installation.

## Concrete Examples (Axiom 92)
1. **Primary Positive Case**: External model `deepseek-reasoner` loads `GEMINI.md`, outputs Gate 1 RTM + Problem Ledger first without calling `edit_file`; after Gate 2 approval, `git commit` triggers `.git/hooks/pre-commit` and passes `guard:anti-hardcoding` + `guard:diff-regression` (Exit Code 0).
2. **Cross-Scenario Heterogeneous Case**: Project installed via `install-to-harness.ps1 -TargetDir <proj> -InstallGitHook` receives `.git/hooks/pre-commit` pointing to `.orbitstack/scripts/` or `~/.gemini/ps-hub/scripts/`, enforcing the same L2 checks even when operated by Claude Code / Cursor / external models.
3. **Negative Counterexample**: External model skips Gate 1, patches a file directly, and attempts `git commit` with a `.skip` in tests -> `.git/hooks/pre-commit` returns Exit Code 1 (`TEST_TAMPERING_SKIP_OR_ONLY_BLOCKED`), and `validateColdBootGateReceipt({ gate1Confirmed: false })` returns `CROSS_MODEL_COLD_BOOT_BYPASS_BLOCKED`.
