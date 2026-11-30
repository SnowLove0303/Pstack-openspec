## ADDED Requirements

### Requirement: Human-First Ergonomics with Agent-Proxy Parity
When designing interactive tools or human-in-the-loop workflows, agents MUST design the primary interaction model around human ergonomics while providing semantically equivalent programmatic channels (API, CLI, MCP, or structured artifacts) so an agent can upload data, supply parameters, or submit decisions on the user's behalf under the same validation contract and with explicit actor provenance (`human` vs `agent_proxy`).

#### Scenario: Interactive upload/decision node supports both human and agent proxy
- **WHEN** a workflow design includes a human-facing step for uploading inputs, configuring parameters, or making a judgment
- **THEN** the design MUST specify a 1:1 equivalent agent-callable channel subject to identical validation gates and actor provenance tracking
