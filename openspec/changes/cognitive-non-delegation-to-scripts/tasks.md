# Tasks: Cognitive Non-Delegation to Scripts

- [x] **Task 1 (L2 Scanner & CLI Wiring)**: Implement `scanScriptSubstitutingCognition` in `scripts/check-problem-brainstorm.mjs` and wire it into `auditFilesForHardcoding` in `scripts/check-anti-hardcoding.mjs`.
  - Verify: `node --test tests/cognitive-non-delegation.test.mjs` (Exit 0)
- [x] **Task 2 (L1 Mirrors)**: Update `GEMINI.md` (`<= 8192` bytes), `skills/pstack-openspec/references/operating-invariants-full.md`, and `skills/ortho-audit/SKILL.md`.
  - Verify: `npm run guard:single-entry-hub` (Exit 0)
- [x] **Task 3 (Tests, Guards, Global Sync & Push)**: Create `tests/cognitive-non-delegation.test.mjs`, run tests + `guard:maintenance` + `guard:anti-hardcoding -- --git-diff` + `guard:single-entry-hub` + `openspec validate` + `sync-to-global.ps1`, commit, and push `release/ps-openspec-v3.00`.
  - Verify: Exit 0
