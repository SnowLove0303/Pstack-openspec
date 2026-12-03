## ADDED Requirements

### Requirement: Universality-Driven High Cohesion and Low Coupling in Constitutional Mirrors
`GEMINI.md`, `worker.md`, and `operating-invariants-full.md` SHALL enforce Axiom 97 (`HIGH_COHESION_LOW_COUPLING_UNIVERSALITY_AXIOM`): cohesion by L0–L4 change-rate, low coupling via abstract contracts/SSOT/IoC (forbidding L2 DB imports, implicit input mutation, and cloning), and Category 4 constant preservation.

#### Scenario: All three mirrors enforce Axiom 97 within 8KB hub limit
- **WHEN** `tests/high-cohesion-low-coupling-rule.test.mjs` and `npm run guard:single-entry-hub` run
- **THEN** all three mirrors SHALL contain Axiom 97 clauses and `GEMINI.md` SHALL remain `<= 8192` bytes.
