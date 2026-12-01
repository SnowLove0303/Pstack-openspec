## ADDED Requirements

### Requirement: Concrete Example-Driven Proposal Construction
Whenever an agent constructs a task solution, architectural plan, or Gate 2 proposal, it MUST include concrete illustrative examples (input -> decision -> output) covering at least a primary positive example, a cross-scenario heterogeneous example, and a boundary/negative counterexample, rather than relying solely on abstract terminology.

#### Scenario: Abstract-only proposal without concrete examples is rejected
- **WHEN** an agent presents a Gate 2 proposal or solution design using only abstract rules or internal symbol names without concrete input/output examples
- **THEN** the proposal violates Axiom 92 and MUST be refined with concrete examples before requesting execution approval
