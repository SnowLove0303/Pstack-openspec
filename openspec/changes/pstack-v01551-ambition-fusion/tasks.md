# Tasks: Pstack v0.15.51 Sync & Ambition Fusion

- [x] **Task 1 (L1 Upstream Sync)**: Sync `bundle/pstack-upstream` from `cursor/plugins/pstack` (`aa9d1df`, `v0.15.51`) including `no-prose`, Lean 4 `statechart`, `eval.md`, `poteto-help`, and `plugin.json`.
  - Verify: `npm run guard:pstack-sync` (Exit 0)
- [x] **Task 2 (Route Map & Slash Command)**: Update `docs/pstack-openspec-route-map.json` (`v0.15.51`, `aa9d1df`, `companionSkills`: `no-prose`, `ambition-reframe`, keeping `routes.length === 23`), add `workflows/no-prose.md`, and update `workflows/ps-guide.md`.
  - Verify: `node --test tests/pstack-v01551-ambition-fusion.test.mjs` (Exit 0)
- [x] **Task 3 (L2 Guards & Tests)**: Update `scripts/check-pstack-sync.mjs` (`MIN_UPSTREAM_VERSION = '0.15.51'`, `NO_PROSE_SKILL_MISSING`, `validateAmbitionReframe`, `validateNoProseAblation`) and create `tests/pstack-v01551-ambition-fusion.test.mjs`.
  - Verify: `node --test tests/pstack-v01551-ambition-fusion.test.mjs tests/pstack-reframe-fusion.test.mjs tests/pstack-latest-evolution-fusion.test.mjs` (Exit 0)
- [x] **Task 4 (Verify, Global Sync & Push)**: Run `guard:pstack-sync`, `guard:maintenance`, `guard:anti-hardcoding`, `guard:single-entry-hub`, `openspec validate`, `sync-to-global.ps1`, commit, and push `release/ps-openspec-v3.00`.
  - Verify: Exit 0
