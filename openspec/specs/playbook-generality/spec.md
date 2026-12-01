# playbook-generality Specification

## Purpose
Bind the generality philosophy (Mechanism-vs-Policy/Data orthogonality, Class A–D triage, L0–L4 layer boundaries, Axiom 85 4D justification, and Category 4 protocol-invariant whitelist) directly into Ps-openspec Playbook routing, catalog, and workflow stages.

## Requirements

### Requirement: Playbook-Level Generality Binding in Route Registry
The route registry (`docs/pstack-openspec-route-map.json`) SHALL preserve the `routes.length === 23` invariant and SHALL declare a top-level `generalityPolicy` together with a `generalityGate` constraint on every Playbook route entry.

#### Scenario: Route registry preserves 23 routes with generality gates
- **WHEN** `docs/pstack-openspec-route-map.json` is parsed
- **THEN** `routes.length` SHALL equal `23`
- **AND** `generalityPolicy` SHALL be present at the top level
- **AND** every route in `routes` SHALL contain a non-empty `generalityGate` string specifying its Class A–D / L0–L4 / Axiom 85 expectation.

### Requirement: Playbook Catalog and Workflow Stage Generality Enforcement
The Playbook catalog (`skills/pstack-openspec/references/playbooks-catalog.md`) and Step 1/Step 3 workflows (`workflows/ps-explore.md`, `workflows/ps-apply.md`) SHALL bind generality checks (Class A–D classification, Mechanism-vs-Policy/Data orthogonality, Axiom 85 justification, and Category 4 anti-over-abstraction whitelist) to each Playbook category without modifying `bundle/pstack-upstream/`.

#### Scenario: Step 1 Explore binds Playbook and triages Class A–D
- **WHEN** an Agent executes `workflows/ps-explore.md`
- **THEN** the Agent SHALL match the Playbook in `pstack-openspec-route-map.json`, inspect its `generalityGate`, and classify the problem/change into Class A–D and L0–L4 target layer before Step 2 legislation.
