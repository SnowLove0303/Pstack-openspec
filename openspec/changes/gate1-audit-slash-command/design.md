# Design: `/gate1-audit` Anti-Evaporation & Gate 1 Itemized Audit

## 1. Three-Tier Separation
- **L4 Slash Command (`workflows/gate1-audit.md`, `workflows/ps-guide.md`)**: User-invocable `/gate1-audit` workflow synced to Antigravity plugin skills.
- **L2 Engine (`scripts/check-problem-ledger-ruling.mjs`)**: Pure `validateGate1Audit(record)` enforcing baseline reload, 1:1 set conservation, and per-item evidence.
- **Tests (`tests/gate1-audit-command.test.mjs`)**: Verifies positive, multi-turn cumulative, and falsifiable negative cases.

## 2. Axiom 85 Four-Part Universality Proof
1. **Context-Stripping**: Applies to any task with Gate 1 requirements/issues and final deliverables.
2. **Non-Externalizable**: Lives in shared `Ps-openspec` slash command + L2 ledger guard.
3. **Universal Invariant**: `gate1ItemIds ⊆ auditedItems` with reload flags and direct evidence.
4. **Orthogonal Variants (>= 2)**: (a) Software feature RTM audit; (b) Multi-turn defect ledger `[ISSUE-01..K]` audit.
