# Proposal: OrthoAudit Call-Chain Scope, Heuristic-Substitution, Verifier-Independence, Freshness & Bidirectional Probe Upgrade

## Why
Session `495129e7-a9d2-4fdc-b751-62f3f98fe491` exposed five systemic blind spots in `OrthoAudit`:
1. **`[ISSUE-01]` Heuristic Policy Substitution**: Replacing literal business wordlists with surface-feature heuristics (e.g., punctuation + character length thresholds) in `[Engine Core]` was misclassified as "zero-hardcoding `PASS`", even though the universal layer was still making implicit business/role decisions instead of delegating policy to L1 user data / authoritative anchors.
2. **`[ISSUE-02]` Scope Selection Laundering**: `OrthoAudit` audited only a narrow list of "active core files" or `git diff`, silently excluding upstream adapters and active legacy modules that still contained hardcoded wordlists feeding the pipeline.
3. **`[ISSUE-03]` Verifier Heuristic Echoing**: The same surface-feature heuristic was copied into both the generator and the mechanical verifier, creating circular self-validation.
4. **`[ISSUE-04]` Post-Audit Mutation Escape**: Additional source edits occurred *after* `OrthoAudit` returned `APPROVED`, without invalidating the stale verdict or re-auditing the final diff.
5. **`[ISSUE-05]` One-Sided Probes**: Heterogeneous probes only verified 2 passing examples without testing bidirectional adversarial counter-examples (false positives and false negatives) against retained conditional branches.

## What Changes
- Upgrade `skills/ortho-audit/SKILL.md` and `workflows/ortho-audit.md` with:
  - **Heuristic Policy Substitution Gate** (`HEURISTIC_POLICY_SUBSTITUTION_BLOCKED`) under Target 3 / Q3.
  - **Two-Mode Call-Chain Scope & Zero Silent Exclusion** (`CALL_CHAIN_SCOPE_OMISSION_BLOCKED`) in Step 1.
  - **Verifier Independence Check** (`VERIFIER_HEURISTIC_ECHO_BLOCKED`) in Q4/Q5.
  - **Audit Freshness Snapshot Lock** (`AUDIT_STALE_AFTER_EDIT_BLOCKED`) in Step 0 / Report Template.
  - **Bidirectional Adversarial Counter-Example Probes** (False-Positive + False-Negative probes) in Step 3.
- Extend `scripts/check-blind-audit.mjs` with `validateOrthoAuditSnapshot(trail)` (checking `auditedHead`, `dirtyAfterAudit`, `scopeMode`, `excludedModulesWithProof`, and `bidirectionalProbes` when present) and add unit tests in `tests/ortho-audit-hardening.test.mjs`.

## Impact
- **Positive**: Any future `OrthoAudit` run blocks heuristic-for-wordlist substitutions, prevents silent call-chain exclusions, detects verifier-generator co-heuristics, invalidates stale approvals after post-audit edits, and requires bidirectional falsification probes.
- **Compatibility**: Additive to existing `.harness/blind-audit-trail.json` idle baseline and backward compatible when `orthoAuditSnapshot` is omitted from legacy trails.
