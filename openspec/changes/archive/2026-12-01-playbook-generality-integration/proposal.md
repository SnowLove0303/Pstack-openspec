# Proposal: Incorporate Generality Philosophy into Ps-openspec Playbooks

## Why
The generality philosophy (program-data orthogonality, L0–L4 layering & Class A–D routing, Axiom 85 four-dimensional universality justification, zero-source-diff heterogeneous probing, and Category 4 protocol-invariant whitelist) is currently concentrated in architecture references and `OrthoAudit`, rather than being explicitly bound to each Playbook execution route. As a result, Agents executing `bug-fix`, `feature`, `refactor`, `migration`, `how`, `why`, or `interrogate` playbooks do not automatically inherit Playbook-specific generality checkpoints at routing and Step 1–3 boundaries.

## What Changes
1. **Playbook Catalog (`skills/pstack-openspec/references/playbooks-catalog.md`)**:
   - Add a **通用性思想强制绑定矩阵（Generality Binding Matrix）** mapping each Playbook category (Defect Fix, Feature/Migration, Refactor/Performance, Investigation/Architecture, Quality/Audit) to its mandatory Class A–D triage, L0–L4 landing layer, Axiom 85 justification, and verification probe.
   - Embed generality-check steps into the `/poteto-mode` routing workflow.
2. **Route Registry (`docs/pstack-openspec-route-map.json`)**:
   - Preserve `routes.length === 23` and all existing fields intact.
   - Add top-level `"generalityPolicy"` and per-route `"generalityGate"` bindings across the 23 Playbook routes so Step 1 routing surfaces the exact generality constraint for the matched Playbook.
3. **Workflow Playbook Stages (`workflows/ps-explore.md`, `workflows/ps-apply.md`)**:
   - In `workflows/ps-explore.md`: add Class A–D triage and L1–L4 target-layer pre-check right after Playbook binding.
   - In `workflows/ps-apply.md`: enforce the matched Playbook's `"generalityGate"` (Mechanism vs. Policy/Data separation, no Class A/B hacks in L2 Core) during Step 3 execution.
4. **Global Sync & Verification**:
   - Run `scripts/tests/gemini-adapter.test.mjs`, `scripts/tests/sync-to-global.test.mjs`, `tests/pstack-reframe-fusion.test.mjs`, `scripts/check-single-entry-hub.mjs`, and `scripts/sync-to-global.ps1`.

## Impact
- **Positive**: Every Playbook invocation in `Ps-openspec` enforces generality from Step 1 routing through Step 3 execution without touching the read-only `bundle/pstack-upstream/` mirror.
- **Backward Compatibility**: `routes.length === 23` invariant and all existing route-map consumers remain 100% compatible.
