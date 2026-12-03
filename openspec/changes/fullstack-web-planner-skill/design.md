# Design: Full-Stack Web Planner Skill (`fullstack-web-planner`)

## 1. Three-Tier Separation
- **L1 Skill Asset (`skills/fullstack-web-planner/SKILL.md`)**: Pure self-contained Markdown skill for Gemini Web + local toolbox lookup.
- **L1 Registry (`docs/toolbox-index.json`) & L3 Sync (`scripts/sync-to-global.mjs`)**: Registers `fullstack-web-planner` with web/fullstack/planning triggers and syncs it to `~/.gemini/ps-hub/skills/`.
- **Deliverable (`output/fullstack-web-planner.zip`)**: Packaged zip archive containing `fullstack-web-planner/SKILL.md` for direct user download/sharing.
- **Tests (`tests/fullstack-web-planner.test.mjs`)**: Verifies registration, zero `Ps-openspec` leakage, verbatim desktop-exe inclusion, source immutability, and zip validity.

## 2. Axiom 85 Four-Part Universality Proof
1. **Context-Stripping**: Domain-neutral full-stack planning methodology applicable to any Web, API, DB, or Desktop EXE project.
2. **Non-Externalizable**: Registered as a standard `SKILL.md` in the toolbox index so both Gemini Web and local agents can discover it.
3. **Universal Invariant**: Web-facing skill MUST have zero local harness leakage (`Ps-openspec`) and preserve `desktop-exe-development` source immutability.
4. **Orthogonal Variants (>= 2)**: (a) Pure Web SaaS full-stack planning; (b) Web + Desktop EXE (Tauri v2) hybrid app planning.
