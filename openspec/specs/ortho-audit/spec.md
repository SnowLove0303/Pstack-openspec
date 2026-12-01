# ortho-audit Specification

## Purpose
Enforce file-by-file complete inspection and zero-gap, segment-by-segment deep semantic/data-flow analysis in `OrthoAudit`, backed by L2 snapshot validation (`FILE_GRANULARITY_OMISSION_BLOCKED` and `CODE_SEGMENT_GAP_BLOCKED`).

## Requirements

### Requirement: Mandatory File-by-File Complete Inspection
During any `OrthoAudit` execution, the auditing Agent SHALL audit every file in the resolved scope (`incremental` or `full-chain`) individually, and SHALL NOT merge multiple files into a single generic summary or skip any in-scope file without a verified dead-code proof.

#### Scenario: Multi-file change audited individually
- **WHEN** `OrthoAudit` runs on a scope containing 3 files (`A`, `B`, `C`)
- **THEN** the audit report SHALL contain dedicated file-level and segment-level entries for each of `A`, `B`, and `C`
- **AND** `validateOrthoAuditSnapshot` SHALL emit `FILE_GRANULARITY_OMISSION_BLOCKED` if `scopedFiles` is provided and any scoped file is absent from `auditedFiles`.

### Requirement: Zero-Gap Code-Segment Decomposition and Deep Analysis
For every audited file, the auditing Agent SHALL partition the file's entire line range (`1..totalLines`) into contiguous, non-overlapping code segments (such as module setup, data/schema definitions, individual functions/methods, conditional/state-machine blocks, and error-handling/I/O boundaries) and perform deep semantic, data-flow, and Q1–Q5 analysis on each segment.

#### Scenario: Contiguous segment coverage across a file
- **WHEN** `OrthoAudit` audits a file of `240` lines
- **THEN** the segment ledger SHALL cover `L1–L240` contiguously with zero uncovered line gaps
- **AND** each segment SHALL record its line range, logical responsibility, cross-segment data-flow/state impact, Q1–Q5 findings, and segment verdict (`PASS`/`BLOCK`).

#### Scenario: Segment gap detected by L2 guard
- **WHEN** `validateOrthoAuditSnapshot` receives `fileSegments` for an audited file with `totalLines: 100` where segments cover only `1..40` and `61..100` (skipping `41..60`)
- **THEN** `validateOrthoAuditSnapshot` SHALL return `valid: false` with violation code `CODE_SEGMENT_GAP_BLOCKED`.
