## ADDED Requirements

### Requirement: Detailed Five-Dimension OrthoAudit Execution (Q1-Q5)
The `ortho-audit` skill MUST guide auditing agents through a detailed five-dimension semantic inspection (Q1 De-Fixture Test, Q2 Class A-D & 4-Dim Universality Proof, Q3 Non-Universal `if` Branch Audit, Q4 Cognitive-Stage Bypass & Silent Fallback Audit, Q5 Cross-Layer Dependency, Portability & Category-4 Whitelist Audit) across all changed files.

#### Scenario: Non-universal conditional branch is detected and blocked
- **WHEN** a code diff introduces or modifies an `if`, `else if`, `switch`, or ternary conditional branch that encodes instance literals, context-fitting magic thresholds/layout heuristics, unrolled branch chains, or invariant-relaxing bypasses
- **THEN** the `ortho-audit` process MUST record it in the itemized `if` audit table and block approval with `NON_UNIVERSAL_IF_BRANCH_BLOCKED`
