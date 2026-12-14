# Tasks: `cross-batch-regression-and-why-audit`

- [x] 1. Create OpenSpec change `cross-batch-regression-and-why-audit` (`proposal.md`, `spec.md`, `design.md`, `tasks.md`).
- [x] 2. Implement `scripts/check-diff-regression-and-tampering.mjs` and wire test-tampering diff scan into `scripts/check-anti-hardcoding.mjs --git-diff`.
- [x] 3. Enforce `Why` adversarial audit & anti-test-tampering across `GEMINI.md` (`<= 8192` bytes), `operating-invariants-full.md`, `skills/ortho-audit/SKILL.md`, `workflows/ortho-audit.md`, `workflows/ps-verify.md`, `docs/toolbox-index.json`, `package.json`, and `scripts/sync-to-global.mjs`.
- [x] 4. Add `tests/cross-batch-why-audit.test.mjs`, run all tests and L2 guards, sync globally via `scripts/sync-to-global.ps1`, and commit/push.
