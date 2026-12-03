# Proposal: Embed Universality-Driven High Cohesion & Low Coupling Rule into `Ps-openspec` (Axiom 97)

## Why
Without anchoring "High Cohesion, Low Coupling" to L0–L4 stability layering, SSOT, IoC, and Category 4 invariants, Agents can create "pseudo-cohesion" (bundling instance heuristics with generic algorithms in one file) or "pseudo-decoupling" (copy-pasting functions across modules instead of calling SSOT APIs, or over-splitting protocol constants).

## What Changes
- **Always-On `GEMINI.md` (<= 8192 bytes)**: Add `**高内聚低耦合（Axiom 97）**` in Section 1 enforcing cohesion by change-rate (`L1` policies, `L2` pure mechanisms, `L3` ACL), contract/SSOT/IoC low coupling (no `L2` DB imports, no implicit input mutation, no cloning), and Category 4 preservation.
- **Subagent & Constitutional Mirrors (`worker.md`, `operating-invariants-full.md`)**: Add Axiom 97 (`HIGH_COHESION_LOW_COUPLING_UNIVERSALITY_AXIOM`).
- **Regression Test & CI (`tests/high-cohesion-low-coupling-rule.test.mjs`, `.github/workflows/ci.yml`)**: Verify three-mirror parity and `guard:single-entry-hub` 8KB limit.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability (`reachabilityPath`)**: Embedded directly in `GEMINI.md` (always-on Antigravity `<RULE[user_global]>`) and `worker.md` (Subagent/Swarm constitution).
- **Anti-Bypass (`antiBypassLayer`)**: Enforced by `guard:single-entry-hub` (8KB limit), `check-anti-hardcoding.mjs`, `ortho-audit` Q5 (SSOT/IoC/Implicit Mutation/God-File), and `tests/high-cohesion-low-coupling-rule.test.mjs`.
- **Cross-Harness Parity (`crossHarnessMapping`)**: Synced to Antigravity (`~/.gemini/config/GEMINI.md`, `~/.gemini/worker.md`, `~/.gemini/ps-hub/...`) and CI runners (`ubuntu-latest` + `windows-latest`).
- **Falsifiable Verification (`falsifiableTest`)**: `tests/high-cohesion-low-coupling-rule.test.mjs` asserts all three mirrors enforce Axiom 97 and fails if any clause is removed.
