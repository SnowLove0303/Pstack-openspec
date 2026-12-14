import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  scanTestDiffForTampering,
  validateCrossBatchScopeAndWhyAudit,
} from '../scripts/check-diff-regression-and-tampering.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

test('1. Blocks test.skip/.only injection and empty catch swallowing in test diffs', () => {
  const tamperedDiff = [
    'diff --git a/tests/payment.test.mjs b/tests/payment.test.mjs',
    '--- a/tests/payment.test.mjs',
    '+++ b/tests/payment.test.mjs',
    '@@ -10,4 +10,6 @@',
    '-test("validates total", () => {',
    '+test.skip("validates total", () => {',
    '+  try { runCheckout(); } catch {}',
    '   assert.equal(calcTotal(), 100);',
  ].join('\n');

  const res = scanTestDiffForTampering(tamperedDiff, 'tests/payment.test.mjs');
  assert.equal(res.valid, false);
  assert.ok(res.violations.some((v) => v.code === 'TEST_TAMPERING_SKIP_OR_ONLY_BLOCKED'));
  assert.ok(res.violations.some((v) => v.code === 'TEST_SILENT_SWALLOW_BLOCKED'));
});

test('2. Blocks assertion removal or strict-to-truthy weakening in test diffs', () => {
  const weakenedDiff = [
    'diff --git a/tests/parser.test.mjs b/tests/parser.test.mjs',
    '--- a/tests/parser.test.mjs',
    '+++ b/tests/parser.test.mjs',
    '@@ -1,4 +1,4 @@',
    '-  assert.deepStrictEqual(result, { status: "ok", count: 3 });',
    '+  assert.ok(result);',
  ].join('\n');

  const res = scanTestDiffForTampering(weakenedDiff, 'tests/parser.test.mjs');
  assert.equal(res.valid, false);
  assert.ok(res.violations.some((v) => v.code === 'TEST_ASSERTION_WEAKENING_BLOCKED'));

  const additiveRegressionDiff = [
    'diff --git a/tests/parser.test.mjs b/tests/parser.test.mjs',
    '--- a/tests/parser.test.mjs',
    '+++ b/tests/parser.test.mjs',
    '@@ -10,0 +11,3 @@',
    '+test("new regression invariant", () => {',
    '+  assert.deepStrictEqual(parseEdgeCase(), { valid: true });',
    '+});',
  ].join('\n');

  const cleanRes = scanTestDiffForTampering(additiveRegressionDiff, 'tests/parser.test.mjs');
  assert.equal(cleanRes.valid, true, `Unexpected violations: ${JSON.stringify(cleanRes.violations)}`);
});

test('3. Blocks cross-batch scope drift and missing Why adversarial audit records', () => {
  const badRes = validateCrossBatchScopeAndWhyAudit({
    changedFiles: ['src/core.mjs', 'src/unrelated-legacy.mjs', 'tests/core.test.mjs'],
    authorizedPaths: ['src/core.mjs', 'tests/core.test.mjs'],
    whyAuditRecords: [
      {
        file: 'src/core.mjs',
        linkedReqOrIssue: 'REQ-01',
        whyNecessary: 'Implements requested boundary validation in core pipeline.',
        whyNoSilentRegression: 'Verified all callers in src/index.mjs pass non-empty arrays.',
      },
      {
        file: 'tests/core.test.mjs',
        linkedReqOrIssue: 'REQ-01',
        whyNecessary: 'Adds regression coverage for empty input boundary.',
        whyNoSilentRegression: 'Only appends new test case; existing assertions untouched.',
        testIntegrityVerdict: 'NEW_REGRESSION_TEST',
      },
    ],
  });

  assert.equal(badRes.valid, false);
  assert.ok(badRes.violations.some((v) => v.code === 'CROSS_BATCH_SCOPE_DRIFT_BLOCKED'));
  assert.ok(badRes.violations.some((v) => v.code === 'WHY_ADVERSARIAL_AUDIT_MISSING_BLOCKED'));

  const goodRes = validateCrossBatchScopeAndWhyAudit({
    changedFiles: ['src/core.mjs', 'tests/core.test.mjs'],
    authorizedPaths: ['src/core.mjs', 'tests/core.test.mjs'],
    whyAuditRecords: [
      {
        file: 'src/core.mjs',
        linkedReqOrIssue: 'REQ-01',
        whyNecessary: 'Implements requested boundary validation in core pipeline.',
        whyNoSilentRegression: 'Verified all callers in src/index.mjs pass non-empty arrays.',
      },
      {
        file: 'tests/core.test.mjs',
        linkedReqOrIssue: 'REQ-01',
        whyNecessary: 'Adds regression coverage for empty input boundary.',
        whyNoSilentRegression: 'Only appends new test case; existing assertions untouched.',
        testIntegrityVerdict: 'NEW_REGRESSION_TEST',
      },
    ],
  });

  assert.equal(goodRes.valid, true, `Unexpected violations: ${JSON.stringify(goodRes.violations)}`);
});

test('4. Every-round reachability & L1 constitutional parity across GEMINI.md, ortho-audit, ps-verify, and invariants', () => {
  const geminiMd = readFileSync(path.join(repoRoot, 'GEMINI.md'), 'utf8');
  assert.match(geminiMd, /Why.*对抗性审计/);
  assert.match(geminiMd, /放宽测试断言/);

  const invariants = readFileSync(
    path.join(repoRoot, 'skills/pstack-openspec/references/operating-invariants-full.md'),
    'utf8'
  );
  assert.match(invariants, /CROSS_BATCH_REGRESSION_&_WHY_ADVERSARIAL_AUDIT_PROTOCOL/);

  const orthoSkill = readFileSync(path.join(repoRoot, 'skills/ortho-audit/SKILL.md'), 'utf8');
  assert.match(orthoSkill, /TEST_ASSERTION_WEAKENING_BLOCKED/);
  assert.match(orthoSkill, /WHY_ADVERSARIAL_AUDIT_MISSING_BLOCKED/);

  const orthoWorkflow = readFileSync(path.join(repoRoot, 'workflows/ortho-audit.md'), 'utf8');
  assert.match(orthoWorkflow, /Why.*对抗性审计/);

  const psVerifyWorkflow = readFileSync(path.join(repoRoot, 'workflows/ps-verify.md'), 'utf8');
  assert.match(psVerifyWorkflow, /check-diff-regression-and-tampering\.mjs/);
  assert.match(psVerifyWorkflow, /Why.*对抗性审计/);

  const checkAntiHardcoding = readFileSync(path.join(repoRoot, 'scripts/check-anti-hardcoding.mjs'), 'utf8');
  assert.match(checkAntiHardcoding, /scanTestDiffForTampering/);
});
