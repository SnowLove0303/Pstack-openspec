import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  auditFilesForHardcoding,
  scanPolicyPointerCoupling,
  scanSilentNumericFallbackDefaults,
} from '../scripts/check-anti-hardcoding.mjs';
import os from 'node:os';
import { validateAggregatedDiagnostics } from '../scripts/check-blind-audit.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

test('scanPolicyPointerCoupling blocks explicit L1 rule pointers in L2 and allows generic operator dispatch', () => {
  const coupled = scanPolicyPointerCoupling(`
    export function applyTransform(node, policy) {
      if (policy.section2SplitFixRule) {
        return splitNode(node);
      }
      return node;
    }
  `, 'core/engine.mjs');
  assert.equal(coupled.valid, false);
  assert.ok(coupled.violations.some((v) => v.code === 'L2_TO_L1_POLICY_POINTER_BLOCKED'));

  const generic = scanPolicyPointerCoupling(`
    export function applyTransform(node, rules, operators) {
      for (const rule of rules) {
        if (matchesPredicate(node, rule.predicate)) {
          node = operators[rule.operator](node, rule.params);
        }
      }
      return node;
    }
  `, 'core/engine.mjs');
  assert.equal(generic.valid, true);
});

test('scanSilentNumericFallbackDefaults blocks magic-number fallbacks and allows Fail-Closed SSOT reads', () => {
  const silent = scanSilentNumericFallbackDefaults(`
    const indent = topology.indentDxa || 500;
    const height = rowSpec.rowHeight ?? 420;
  `, 'core/layout.mjs');
  assert.equal(silent.valid, false);
  assert.equal(silent.violations.length, 2);
  assert.ok(silent.violations.every((v) => v.code === 'SILENT_FALLBACK_DEFAULT_BLOCKED'));

  const failClosed = scanSilentNumericFallbackDefaults(`
    if (topology.indentDxa === undefined) {
      throw new Error('MISSING_TOPOLOGY_INDENT_DXA');
    }
    const indent = topology.indentDxa;
  `, 'core/layout.mjs');
  assert.equal(failClosed.valid, true);
});

test('validateAggregatedDiagnostics blocks single-error fail-fast reports and accepts AGGREGATED_ALL', () => {
  const failFast = validateAggregatedDiagnostics({
    mode: 'SINGLE_ERROR_FAIL_FAST',
    errorCount: 1,
    items: [],
  });
  assert.equal(failFast.valid, false);
  assert.ok(failFast.violations.some((v) => v.code === 'SINGLE_ERROR_FAIL_FAST_DIAGNOSTIC_BLOCKED'));

  const aggregated = validateAggregatedDiagnostics({
    mode: 'AGGREGATED_ALL',
    errorCount: 2,
    items: [
      { code: 'UNTRANSLATED_NODE', location: 'section[2].item[4]' },
      { code: 'INDENT_MISMATCH', location: 'section[8].row[1]' },
    ],
  });
  assert.equal(aggregated.valid, true);
});

test('ortho-audit and operating-invariants-full codify all three universal constraints', () => {
  const ortho = fs.readFileSync(path.join(REPO_ROOT, 'skills', 'ortho-audit', 'SKILL.md'), 'utf8');
  assert.ok(ortho.includes('L2_TO_L1_POLICY_POINTER_BLOCKED'));
  assert.ok(ortho.includes('SILENT_FALLBACK_DEFAULT_BLOCKED'));
  assert.ok(ortho.includes('SINGLE_ERROR_FAIL_FAST_DIAGNOSTIC_BLOCKED'));

  const full = fs.readFileSync(
    path.join(REPO_ROOT, 'skills', 'pstack-openspec', 'references', 'operating-invariants-full.md'),
    'utf8'
  );
  assert.ok(full.includes('L2_TO_L1_POLICY_POINTER_BLOCKED'));
  assert.ok(full.includes('SILENT_FALLBACK_DEFAULT_BLOCKED'));
  assert.ok(full.includes('SINGLE_ERROR_FAIL_FAST_DIAGNOSTIC_BLOCKED'));
});

test('auditFilesForHardcoding CLI pipeline catches policy-pointer coupling and silent numeric fallbacks E2E', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ps-hardcode-e2e-'));
  try {
    const targetFile = path.join(tmpDir, 'core-engine.mjs');
    fs.writeFileSync(
      targetFile,
      `export function run(node, policy, topology) {
        const indent = topology.indentDxa || 500;
        if (policy.section2FixRule) return indent;
        return indent;
      }\n`,
      'utf8'
    );
    const res = auditFilesForHardcoding(['core-engine.mjs'], tmpDir);
    assert.equal(res.valid, false);
    assert.ok(res.violations.some((v) => v.code === 'L2_TO_L1_POLICY_POINTER_BLOCKED'));
    assert.ok(res.violations.some((v) => v.code === 'SILENT_FALLBACK_DEFAULT_BLOCKED'));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
