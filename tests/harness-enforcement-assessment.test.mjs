import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateHarnessEnforcementAssessment } from '../scripts/check-problem-brainstorm.mjs';

describe('Axiom 93: Ps-openspec Maintenance Harness Enforcement Assessment', () => {
  it('blocks paper-only prose rules without hard anti-bypass enforcement', () => {
    const res = validateHarnessEnforcementAssessment({
      reachabilityPath: 'references/deep-doc.md',
      antiBypassLayer: 'prose-only',
      crossHarnessMapping: 'Antigravity only',
      falsifiableTest: 'Manual reminder',
    });
    assert.equal(res.valid, false);
    assert.ok(res.violations.some((v) => v.code === 'HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED'));
  });

  it('blocks maintenance changes missing reachability, crossHarnessMapping, or falsifiableTest', () => {
    const res = validateHarnessEnforcementAssessment({
      antiBypassLayer: 'L2 guard script',
    });
    assert.equal(res.valid, false);
    assert.equal(res.violations.length, 3);
    assert.ok(res.violations.every((v) => v.code === 'HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED'));
  });

  it('passes when all 4 enforcement dimensions are concretely backed', () => {
    const res = validateHarnessEnforcementAssessment({
      reachabilityPath: 'GEMINI.md -> recursive-self-improvement-protocol.md + /ortho-audit workflow',
      antiBypassLayer: 'L2 guard (scripts/check-blind-audit.mjs) + Workflow mandatory output fields',
      crossHarnessMapping: 'Antigravity (~/.gemini sync) + CLI/CI L2 guard + AGENTS.md parity',
      falsifiableTest: 'tests/ortho-audit-hardening.test.mjs verifies exit/fail on stale or unverified edits',
    });
    assert.equal(res.valid, true);
    assert.equal(res.violations.length, 0);
  });
});
