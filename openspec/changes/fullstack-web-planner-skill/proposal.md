# Proposal: Full-Stack Web Planner Skill (`fullstack-web-planner`) & Zip Deliverable

## Why
The user needs a self-contained full-stack planning skill that can be pasted or uploaded directly into **Gemini Web** (which has no local `Ps-openspec` CLI or hooks) while also being registered in the local toolbox layer (`docs/toolbox-index.json` and `scripts/sync-to-global.mjs`). The skill combines Obra's requirement alignment & architecture selection (`brainstorming`), structured requirement spec authoring, granular full-stack task breakdown (`writing-plans`), L0–L4 layered architecture principles (without mentioning `Ps-openspec`), and a verbatim copy of `skills/desktop-exe-development/SKILL.md` (without modifying the source file).

## 1:1 Requirement Traceability Matrix (RTM)
- **REQ-01**: Create `skills/fullstack-web-planner/SKILL.md` and register it in `docs/toolbox-index.json` and `scripts/sync-to-global.mjs`.
- **REQ-02**: Include requirement alignment & architecture option comparison, requirement spec construction, and granular full-stack task breakdown.
- **REQ-03**: Embed L0–L4 layering, mechanism-vs-policy orthogonality, and dependency-direction rules.
- **REQ-04**: Verbatim copy `skills/desktop-exe-development/SKILL.md` content into the new skill without modifying `skills/desktop-exe-development/SKILL.md`.
- **REQ-05**: Keep the new skill free of `Ps-openspec` / `ps-hub` references so it works standalone on Gemini Web, and deliver `output/fullstack-web-planner.zip`.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability**: Registered in `docs/toolbox-index.json` (`ps-toolbox-index.json`) and `SKILLS_TO_HUB` in `scripts/sync-to-global.mjs`, synced to `~/.gemini/ps-hub/skills/fullstack-web-planner/SKILL.md`.
- **Anti-Bypass**: `npm run guard:single-entry-hub` (`check-single-entry-hub.mjs`) validates `docs/toolbox-index.json` path existence; `tests/fullstack-web-planner.test.mjs` enforces zero `Ps-openspec` leakage, verbatim desktop-exe section parity, and zip deliverable existence.
- **Cross-Harness**: Self-contained Markdown skill works on Gemini Web, Antigravity, and Codex; Node.js ESM tests run on Windows and Linux CI.
- **Falsifiable**: `tests/fullstack-web-planner.test.mjs` fails (Exit Code 1) if `Ps-openspec` tokens appear in `skills/fullstack-web-planner/SKILL.md`, if `desktop-exe-development` content is missing/altered, or if `output/fullstack-web-planner.zip` is missing.
