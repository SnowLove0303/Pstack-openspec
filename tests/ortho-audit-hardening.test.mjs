import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateBlindAuditTrail, validateOrthoAuditSnapshot } from '../scripts/check-blind-audit.mjs';

describe('OrthoAudit Call-Chain Scope, Freshness Lock & Bidirectional Probes', () => {
  it('passes valid full-chain snapshot with zero silent exclusions, fresh HEAD, and FP/FN probes', () => {
    const res = validateOrthoAuditSnapshot({
      scopeMode: 'full-chain',
      auditedHead: 'abc1234',
      currentHead: 'abc1234',
      dirtySourceFilesAfterAudit: 0,
      excludedModules: [{ module: '_archive/legacy.js', zeroRefProof: '0 imports across entrypoints' }],
      retainedConditionCount: 1,
      bidirectionalProbes: {
        falsePositiveProbes: ['Note: see below.'],
        falseNegativeProbes: ['Other provisions'],
      },
    });
    assert.equal(res.valid, true);
    assert.equal(res.violations.length, 0);
  });

  it('blocks silent module exclusion without zeroRefProof or userApproved', () => {
    const res = validateOrthoAuditSnapshot({
      scopeMode: 'full-chain',
      auditedHead: 'abc1234',
      currentHead: 'abc1234',
      dirtySourceFilesAfterAudit: 0,
      excludedModules: [{ module: 'src/msds-source-semantic-adapter.js' }],
    });
    assert.equal(res.valid, false);
    assert.ok(res.violations.some((v) => v.code === 'CALL_CHAIN_SCOPE_OMISSION_BLOCKED'));
  });

  it('blocks stale audit verdict when source is edited after audit', () => {
    const res = validateOrthoAuditSnapshot({
      scopeMode: 'incremental',
      auditedHead: 'abc1234',
      currentHead: 'def5678',
      dirtySourceFilesAfterAudit: 1,
    });
    assert.equal(res.valid, false);
    assert.ok(res.violations.some((v) => v.code === 'AUDIT_STALE_AFTER_EDIT_BLOCKED'));
  });

  it('blocks retained condition missing either FP or FN counter-example probe', () => {
    const res = validateOrthoAuditSnapshot({
      scopeMode: 'incremental',
      auditedHead: 'abc1234',
      currentHead: 'abc1234',
      dirtySourceFilesAfterAudit: 0,
      retainedConditionCount: 2,
      bidirectionalProbes: {
        falsePositiveProbes: ['Note: see below.'],
        falseNegativeProbes: [],
      },
    });
    assert.equal(res.valid, false);
    assert.ok(res.violations.some((v) => v.code === 'BIDIRECTIONAL_PROBE_MISSING_BLOCKED'));
  });

  it('preserves backward compatibility for validateBlindAuditTrail without orthoAuditSnapshot and validates when present', () => {
    const legacyRes = validateBlindAuditTrail({
      executorId: 'exec-1',
      auditorId: 'aud-1',
      witnesses: [{ requirementId: 'REQ-1', artifactPath: 'out.pdf', observedSlice: 'Section 15 heading bold', verdict: 'PASS' }],
      adversarialProbes: ['Swapped column order'],
    });
    assert.equal(legacyRes.valid, true);

    const staleTrailRes = validateBlindAuditTrail({
      executorId: 'exec-1',
      auditorId: 'aud-1',
      witnesses: [{ requirementId: 'REQ-1', artifactPath: 'out.pdf', observedSlice: 'Section 15 heading bold', verdict: 'PASS' }],
      adversarialProbes: ['Swapped column order'],
      orthoAuditSnapshot: {
        scopeMode: 'incremental',
        auditedHead: 'abc1234',
        currentHead: 'xyz9999',
        dirtySourceFilesAfterAudit: 0,
      },
    });
    assert.equal(staleTrailRes.valid, false);
    assert.ok(staleTrailRes.violations.some((v) => v.code === 'AUDIT_STALE_AFTER_EDIT_BLOCKED'));
  });

  it('blocks file-level omission when scopedFiles has a file absent from auditedFiles ([ISSUE-01])', () => {
    const res = validateOrthoAuditSnapshot({
      scopeMode: 'incremental',
      auditedHead: 'abc1234',
      currentHead: 'abc1234',
      dirtySourceFilesAfterAudit: 0,
      scopedFiles: ['src/a.js', 'src/b.js'],
      auditedFiles: ['src/a.js'],
    });
    assert.equal(res.valid, false);
    assert.ok(res.violations.some((v) => v.code === 'FILE_GRANULARITY_OMISSION_BLOCKED'));
  });

  it('blocks code segment gaps or uncovered line ranges in fileSegments ([ISSUE-02])', () => {
    const res = validateOrthoAuditSnapshot({
      scopeMode: 'incremental',
      auditedHead: 'abc1234',
      currentHead: 'abc1234',
      dirtySourceFilesAfterAudit: 0,
      scopedFiles: ['src/a.js'],
      auditedFiles: ['src/a.js'],
      fileSegments: [
        {
          file: 'src/a.js',
          totalLines: 100,
          segments: [
            { startLine: 1, endLine: 40 },
            { startLine: 61, endLine: 100 },
          ],
        },
      ],
    });
    assert.equal(res.valid, false);
    assert.ok(res.violations.some((v) => v.code === 'CODE_SEGMENT_GAP_BLOCKED'));
  });

  it('passes when all scopedFiles are audited and fileSegments cover 1..totalLines contiguously', () => {
    const res = validateOrthoAuditSnapshot({
      scopeMode: 'full-chain',
      auditedHead: 'abc1234',
      currentHead: 'abc1234',
      dirtySourceFilesAfterAudit: 0,
      scopedFiles: ['src/a.js', 'src/b.js'],
      auditedFiles: ['src/a.js', 'src/b.js'],
      fileSegments: [
        {
          file: 'src/a.js',
          totalLines: 100,
          segments: [
            { startLine: 1, endLine: 45 },
            { startLine: 46, endLine: 100 },
          ],
        },
        {
          file: 'src/b.js',
          totalLines: 50,
          segments: [{ startLine: 1, endLine: 50 }],
        },
      ],
    });
    assert.equal(res.valid, true);
    assert.equal(res.violations.length, 0);
  });
});
