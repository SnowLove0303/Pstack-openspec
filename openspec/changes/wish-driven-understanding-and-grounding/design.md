# Design: Wish-Driven Understanding & Anti-Wishful-Prose Grounding

## 1. Three-Tier Separation
- **L2 Engine (`scripts/check-pstack-sync.mjs`)**: Exports `validateWishUnderstanding(record)` and `scanWishfulProseRules(markdownText)` as pure, domain-neutral validators.
- **L1 Registry & Reference (`docs/pstack-openspec-route-map.json`, `operating-invariants-full.md`)**: Registers `wish-driven-understanding` under `companionSkills` (keeping `routes.length === 23`) and documents the two-phase wish-understanding + executable-grounding loop.
- **L4 Workflow (`workflows/no-prose.md`)**: References `scanWishfulProseRules` during `/no-prose` audits.
- **Tests (`tests/wish-driven-understanding-and-grounding.test.mjs`)**: Verifies positive, cross-scenario, and falsifiable negative cases.

## 2. Axiom 85 Four-Part Universality Proof
1. **Context-Stripping**: Applies to any user wish ingestion and any agent-facing Markdown rule audit.
2. **Non-Externalizable**: Lives in shared `check-pstack-sync.mjs` and `no-prose` workflow.
3. **Universal Invariant**: Understand wishes via `rawWish + implicitExpectations + assumedInterfaces + executableVerifiers`; reject ungrounded wishful-prose rules.
4. **Orthogonal Variants (>= 2)**: (a) Translating a colloquial user feature wish into an OpenSpec RTM; (b) Auditing a project's `AGENTS.md` for ungrounded imperative reminders.
