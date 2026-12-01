# Proposal: OrthoAudit File-by-File & Code-Segment-by-Segment Deepening

## Why
The current `OrthoAudit` workflow (`skills/ortho-audit/SKILL.md` and `workflows/ortho-audit.md`) enforces call-chain scoping and Q1–Q5 semantic checks, but in practice exhibits two granularity and depth gaps:
- **`[ISSUE-01]` Insufficient File-Level Granularity**: In multi-file changes or full-chain audits, files can be grouped together, summarized superficially, or only skimmed at the `git diff` hunk level, leaving un-audited code paths inside scoped files.
- **`[ISSUE-02]` Insufficient Code-Segment Depth**: Within each file, there is no mandatory segmentation into contiguous line ranges / logical blocks (imports/constants, state/data structures, functions/methods, conditional branches, error-handling/I/O segments), nor a zero-gap segment coverage ledger or cross-segment data-flow/state-mutation trace.

## What Changes
1. **Skill & Workflow Deepening (`skills/ortho-audit/SKILL.md`, `workflows/ortho-audit.md`)**:
   - Upgrade Step 1 & Step 2 into a **mandatory File-by-File & Segment-by-Segment Deep Audit Protocol**:
     - Every scoped file must be read completely (or in explicit contiguous chunks for large files `> 800` lines) and decomposed into contiguous, zero-gap code segments (`L1–Lk`, `Lk+1–Lm`, ..., up to `L_total`).
     - Each segment must undergo deep analysis covering: (a) segment role & six-layer classification, (b) Q1–Q5 targets & `if`/branch interrogation, (c) cross-segment data flow, parameter mutation, and error-propagation continuity, and (d) explicit segment verdict (`PASS` / `BLOCK` + `file:Lstart-Lend` anchor).
     - Add a **Mandatory Code-Segment Coverage Ledger** to the report template proving 100% file and line-range coverage with zero skipped lines.
   - Add **Axiom 85 Four-Dimensional Universality Justification** for this change.
2. **L2 Snapshot Guard Extension (`scripts/check-blind-audit.mjs` + `tests/ortho-audit-hardening.test.mjs`)**:
   - Extend `validateOrthoAuditSnapshot(snapshot)` (backward-compatibly, triggered when `scopedFiles` or `fileSegments` metadata is present) to reject:
     - Any scoped file missing from `auditedFiles` (`FILE_GRANULARITY_OMISSION_BLOCKED`).
     - Any audited file with missing, overlapping, or gapped line-range segments (`CODE_SEGMENT_GAP_BLOCKED`).
3. **Global Antigravity Synchronization**:
   - Run `scripts/sync-to-global.ps1` so the upgraded `OrthoAudit` skill and `/ortho-audit` slash command take effect globally in `~/.gemini/`.

## Impact
- **Positive**: Eliminates superficial file-level summaries and hunk-only skimming; guarantees 100% file-by-file, segment-by-segment semantic audit depth and machine-verifiable coverage continuity.
- **Backward Compatibility**: Existing `validateOrthoAuditSnapshot` callers without `scopedFiles`/`fileSegments` remain 100% compatible.
