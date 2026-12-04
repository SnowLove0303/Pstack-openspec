# Design: Pstack v0.15.51 Sync & Ambition Fusion

## 1. Three-Tier Separation
- **L1 Upstream Mirror & Route Registry (`bundle/pstack-upstream/`, `docs/pstack-openspec-route-map.json`)**: Syncs `v0.15.51` (`aa9d1df`) immutable upstream files; registers `no-prose` and `ambition-reframe` under `companionSkills` while preserving `routes.length === 23`.
- **L2 Guard Engine (`scripts/check-pstack-sync.mjs`)**: Upgrades `MIN_UPSTREAM_VERSION` to `0.15.51`, checks `no-prose/SKILL.md`, and adds `validateAmbitionReframe` + `validateNoProseAblation`.
- **L4 Slash Command (`workflows/no-prose.md`, `workflows/ps-guide.md`)**: Exposes `/no-prose` in Antigravity.
- **Tests (`tests/pstack-v01551-ambition-fusion.test.mjs`)**: Verifies mirror parity, route-map invariants, and falsifiable L2 guard rejections.

## 2. Axiom 85 Four-Part Universality Proof
1. **Context-Stripping**: Applies to any project rules/docs prose audit or Step 0 problem elevation.
2. **Non-Externalizable**: Belongs in `Ps-openspec`'s shared `check-pstack-sync.mjs` and route map.
3. **Universal Invariant**: Upstream version `>= 0.15.51`; `Ambition` elevation covers all 4 axes; `/no-prose` sinks enforceable rules before pruning.
4. **Orthogonal Variants (>= 2)**: (a) Shrinking `AGENTS.md` / `GEMINI.md` via `/no-prose`; (b) Elevating a narrow bug-fix prompt via `Ambition` + `/reframe`.
