# Tasks: Full-Stack Web Planner Skill (`fullstack-web-planner`)

- [x] **Task 1 (L1 Skill Asset)**: Create `skills/fullstack-web-planner/SKILL.md` combining Obra brainstorming/writing-plans, requirement spec authoring, L0–L4 layering (zero `Ps-openspec` mentions), and verbatim `desktop-exe-development/SKILL.md` body (without touching source).
  - Verify: `node --test tests/fullstack-web-planner.test.mjs` (Exit 0)
- [x] **Task 2 (Toolbox Registration & Sync)**: Register `fullstack-web-planner` in `docs/toolbox-index.json` and `scripts/sync-to-global.mjs` (`SKILLS_TO_HUB`).
  - Verify: `npm run guard:single-entry-hub` (Exit 0)
- [x] **Task 3 (Tests & Zip Deliverable)**: Create `tests/fullstack-web-planner.test.mjs`, package `output/fullstack-web-planner.zip`, and run all tests & guards (`guard:maintenance`, `guard:single-entry-hub`, `guard:anti-hardcoding`, `guard:neutrality`).
  - Verify: Exit 0
- [x] **Task 4 (Global Sync, OpenSpec Validate & Push)**: Run `scripts/sync-to-global.ps1`, `openspec validate`, commit, and push `release/ps-openspec-v3.00`.
  - Verify: Exit 0
