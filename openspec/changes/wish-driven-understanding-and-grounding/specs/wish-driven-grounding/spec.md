# Specification: Wish-Driven Understanding & Anti-Wishful-Prose Grounding

## ADDED Requirements

### Requirement: Structured Wish-Driven Requirement Understanding
Every wish-driven requirement understanding record SHALL include `rawWish`, non-empty `implicitExpectations`, non-empty `assumedInterfaces` (ideal interfaces/primitives assumed before implementation), and non-empty `executableVerifiers`.

#### Scenario: Incomplete wish understanding is blocked
- **WHEN** `validateWishUnderstanding` receives a record missing `rawWish`, `implicitExpectations`, `assumedInterfaces`, or `executableVerifiers`
- **THEN** it SHALL fail with `WISH_UNDERSTANDING_INCOMPLETE_BLOCKED` (Exit Code 1).

### Requirement: Anti-Wishful-Prose Rule Detection
`scanWishfulProseRules` SHALL scan agent-facing Markdown text and reject imperative reminder lines that lack executable grounding (backticked command/symbol/guard/status code or `[JUDGMENT_GATE]` marker).

#### Scenario: Ungrounded imperative wishful prose is blocked
- **WHEN** `scanWishfulProseRules` scans a line containing passive reminders (e.g., `请记得小心处理边界` or `Always remember to keep code clean`) with no executable anchor or `[JUDGMENT_GATE]`
- **THEN** it SHALL fail with `WISHFUL_PROSE_RULE_DETECTED` (Exit Code 1).

#### Scenario: Grounded rule or explicit judgment gate passes
- **WHEN** a rule line binds an executable command/symbol/guard in backticks or declares `[JUDGMENT_GATE]`
- **THEN** `scanWishfulProseRules` SHALL pass (Exit Code 0).
