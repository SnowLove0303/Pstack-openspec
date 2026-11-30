## ADDED Requirements

### Requirement: Hard-Stop and Mandatory User Universal Analysis on Workflow Errors
When an agent encounters any error or failure while executing a generic workflow, the agent MUST immediately halt without editing generic source code, present a universal analysis (problem class A-D attribution, universality impact, and candidate solutions) to the user, and obtain explicit user confirmation before any source modification.

#### Scenario: Unauthorized source patch during workflow execution is blocked
- **WHEN** an agent modifies generic source code during a workflow execution task after encountering an error without `userConfirmedUniversalAnalysis === true` and a complete `universalAnalysisSummary`
- **THEN** `validateWorkflowErrorMutationGate` MUST block the change with `UNAUTHORIZED_WORKFLOW_SOURCE_PATCH_BLOCKED`

#### Scenario: Workflow execution without source mutation or with user-confirmed universal analysis passes
- **WHEN** either no generic source code is mutated during workflow execution, or the user explicitly confirmed the universal analysis before source mutation
- **THEN** `validateWorkflowErrorMutationGate` MUST pass with zero violations
