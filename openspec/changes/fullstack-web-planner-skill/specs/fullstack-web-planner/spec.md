# Specification: Full-Stack Web Planner Skill (`fullstack-web-planner`)

## ADDED Requirements

### Requirement: Self-Contained Web-Ready Full-Stack Planning Skill
`skills/fullstack-web-planner/SKILL.md` SHALL provide requirement alignment & architecture option comparison, L0–L4 layered architecture rules, structured requirement specification authoring, full-stack task breakdown, and a verbatim copy of the `desktop-exe-development` guide, with zero references to `Ps-openspec` or local `~/.gemini/ps-hub` paths.

#### Scenario: Zero Ps-openspec leakage and full capability coverage
- **WHEN** `tests/fullstack-web-planner.test.mjs` inspects `skills/fullstack-web-planner/SKILL.md`
- **THEN** it SHALL contain zero occurrences of `ps-openspec` (case-insensitive) and SHALL include all four planning phases plus the verbatim `desktop-exe-development` body.

### Requirement: Toolbox Registration, Source Immutability, and Zip Delivery
The skill SHALL be registered in `docs/toolbox-index.json` and `scripts/sync-to-global.mjs`, `skills/desktop-exe-development/SKILL.md` SHALL remain unmodified, and `output/fullstack-web-planner.zip` SHALL be generated.

#### Scenario: Toolbox index and zip deliverable verification
- **WHEN** `npm run guard:single-entry-hub` and `tests/fullstack-web-planner.test.mjs` run
- **THEN** both SHALL pass with Exit Code 0 and `output/fullstack-web-planner.zip` SHALL exist as a valid archive.
