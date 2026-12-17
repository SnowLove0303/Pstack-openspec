# Proposal: Cross-Model Zero-Downgrade Enforcement & Physical Git Hook Gate (`CROSS_MODEL_COLD_BOOT_BYPASS_BLOCKED`)

## Why
When Antigravity switches to external/custom models, instruction dilution, Gemini-centric framing, and reliance on voluntary post-edit guard execution cause Agents to skip Gate 1/Gate 2 or silently downgrade to unguarded vibe coding. This change enforces model-agnostic cold-boot hard locks, explicit external-model fallback rules, and physical `.git/hooks/pre-commit` enforcement that operates independently of model compliance.

## 1:1 Requirement Traceability Matrix (RTM)
- **REQ-01**: Add a model-agnostic `[ALL MODELS / EXTERNAL MODELS MANDATORY]` Cold-Boot Hard Gate at the top of `GEMINI.md` (`<= 8192` bytes) and `operating-invariants-full.md` (Axiom 102), enforced by `validateCrossModelEntryContract()` and `validateColdBootGateReceipt()`.
- **REQ-02**: Eliminate Gemini-only framing bias in `GEMINI.md` and `orbitstack-gemini/SKILL.md` so external models recognize the rules as mandatory regardless of model family.
- **REQ-03**: Codify deterministic external-model fallback (`@ember` -> `inherit` or halt/report, never unguarded bypass: `EXTERNAL_MODEL_SILENT_DOWNGRADE_BLOCKED`) in `GEMINI.md`, `orbitstack-gemini/SKILL.md`, and `operating-invariants-full.md`.
- **REQ-04 / PROP-01**: Implement `scripts/check-cross-model-enforcement.mjs` (`npm run guard:cross-model`) with `--install-hook <dir>` to install a cross-platform `.git/hooks/pre-commit` gate running `check-anti-hardcoding.mjs --git-diff` and `check-diff-regression-and-tampering.mjs`, integrated with `install-to-harness.ps1` / `.sh`.
- **PROP-02**: Add falsifiable regression tests in `tests/cross-model-enforcement.test.mjs` covering cold-boot bypass, silent downgrade, Git hook installation/blocking, and L1 parity.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability**: Top-of-file `[ALL MODELS / EXTERNAL MODELS MANDATORY]` banner in `GEMINI.md` (`<= 8192` bytes), `orbitstack-gemini/SKILL.md`, `operating-invariants-full.md`, `docs/toolbox-index.json`, and synced globally via `scripts/sync-to-global.ps1`.
- **Anti-Bypass**: `scripts/check-cross-model-enforcement.mjs` provides both `validateColdBootGateReceipt()` and `.git/hooks/pre-commit` physical commit blocking (Exit Code 1) that cannot be bypassed by an external model skipping guard commands.
- **Cross-Harness**: Pure Node.js ESM L2 guard + POSIX/Windows `.git/hooks/pre-commit` + DSH/Gemini/Codex parity.
- **Falsifiable**: `tests/cross-model-enforcement.test.mjs` tests rejection of missing cold-boot receipts, silent model-downgrade flags, and missing entry banners, plus real temp-repo `.git/hooks/pre-commit` installation and execution.
