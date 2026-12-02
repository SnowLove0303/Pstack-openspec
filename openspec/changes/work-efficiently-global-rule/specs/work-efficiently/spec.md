## ADDED Requirements

### Requirement: Global `Work Efficiently` Batching Rule Under Ps-openspec
`GEMINI.md`, `worker.md`, and `operating-invariants-full.md` SHALL enforce the `Work Efficiently` batching discipline (parallel independent tool calls, substantial single reads without re-reading unchanged content, `&&`/`;` shell chaining, fixing all reported errors before re-running, never skipping checks/gates, and not re-running passing tests/diffs without new edits).

#### Scenario: All three constitutional mirrors contain Work Efficiently invariants within 8KB hub limit
- **WHEN** `tests/work-efficiently-rule.test.mjs` and `npm run guard:single-entry-hub` run
- **THEN** all three mirrors SHALL contain the required `Work Efficiently` clauses and `GEMINI.md` SHALL remain `<= 8192` bytes.
