## ADDED Requirements

### Requirement: Mandatory Pre-Mutation Universality Justification for All Agents
All agents (primary coordinator, subagents, Swarm workers, Fast-Path executions, and cross-harness adapters) MUST NOT modify source code or related core assets solely to force-pass a specific contextual task. Every source or core-asset modification MUST be preceded by a structured universality justification proving that the change satisfies universal engineering principles.

#### Scenario: Context-fitting source mutation is blocked
- **WHEN** an agent proposes or performs a source modification that relaxes shared invariants, introduces context-specific workarounds, or serves only the current task instance without universality justification
- **THEN** the gate and L2 guard MUST block the modification with an explicit violation (`UNIVERSALITY_JUSTIFICATION_MISSING_BLOCKED` or `CONTEXT_FITTING_HACK_BLOCKED`)

#### Scenario: Valid four-dimension universality justification passes
- **WHEN** an agent provides a complete universality justification containing context-stripping proof, non-externalizability rationale, universal invariant statement, and at least two orthogonal verification variants
- **THEN** the universality validation MUST pass and permit proceeding through Gate 2 and Step 3-5 verification

### Requirement: Non-Exempt Fast-Path Universality Enforcement
Fast-Path execution for small or clear tasks MAY condense ceremonial steps, but MUST NOT exempt the agent from providing a pre-mutation universality justification whenever source code or related core assets are modified.

#### Scenario: Fast-Path source edit still requires universality proof
- **WHEN** an agent handles a single-file or localized task via Fast-Path that touches source code
- **THEN** the agent MUST still state and verify the universality justification before finalizing the change
