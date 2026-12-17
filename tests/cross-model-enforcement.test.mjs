import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  PRE_COMMIT_MARKER,
  installGitPreCommitHook,
  validateColdBootGateReceipt,
  validateCrossModelEntryContract,
  verifyGitPreCommitHook,
} from '../scripts/check-cross-model-enforcement.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

test('1. validateCrossModelEntryContract rejects missing all-model marker and passes real repo', () => {
  const missingRes = validateCrossModelEntryContract('# GEMINI\nSome generic prose', '# Adapter');
  assert.equal(missingRes.valid, false);
  assert.ok(missingRes.violations.some((v) => v.code === 'CROSS_MODEL_ENTRY_MARKER_MISSING_BLOCKED'));
  assert.ok(missingRes.violations.some((v) => v.code === 'CROSS_MODEL_COLD_BOOT_LOCK_MISSING_BLOCKED'));
  assert.ok(missingRes.violations.some((v) => v.code === 'EXTERNAL_MODEL_ZERO_DOWNGRADE_MISSING_BLOCKED'));

  const geminiText = readFileSync(path.join(repoRoot, 'GEMINI.md'), 'utf8');
  const adapterText = readFileSync(path.join(repoRoot, 'orbitstack-gemini', 'SKILL.md'), 'utf8');
  const realRes = validateCrossModelEntryContract(geminiText, adapterText);
  assert.equal(realRes.valid, true, `Unexpected violations: ${JSON.stringify(realRes.violations)}`);
});

test('2. validateColdBootGateReceipt blocks bypassed Gate 1/2 and silent external-model downgrade', () => {
  const bypassed = validateColdBootGateReceipt({
    modelName: 'deepseek-reasoner',
    hasReadProjectAgentsMd: true,
    gate1Confirmed: false,
    gate2Authorized: false,
    silentDowngradeDetected: true,
  });
  assert.equal(bypassed.valid, false);
  assert.ok(bypassed.violations.some((v) => v.code === 'CROSS_MODEL_COLD_BOOT_BYPASS_BLOCKED'));
  assert.ok(bypassed.violations.some((v) => v.code === 'EXTERNAL_MODEL_SILENT_DOWNGRADE_BLOCKED'));

  const valid = validateColdBootGateReceipt({
    modelName: 'custom-external-model',
    hasReadProjectAgentsMd: true,
    gate1Confirmed: true,
    gate2Authorized: true,
    silentDowngradeDetected: false,
  });
  assert.equal(valid.valid, true, `Unexpected violations: ${JSON.stringify(valid.violations)}`);
});

test('3. installGitPreCommitHook & verifyGitPreCommitHook work idempotently in a temp Git repo', () => {
  const tempRepo = mkdtempSync(path.join(tmpdir(), 'ps-cross-model-hook-'));
  try {
    execSync('git init', { cwd: tempRepo, stdio: 'ignore' });
    const first = installGitPreCommitHook(tempRepo);
    assert.equal(first.updated, true);
    assert.ok(existsSync(first.hookPath));

    const second = installGitPreCommitHook(tempRepo);
    assert.equal(second.updated, false);

    const verified = verifyGitPreCommitHook(tempRepo);
    assert.equal(verified.valid, true);

    const hookText = readFileSync(first.hookPath, 'utf8');
    assert.ok(hookText.includes(PRE_COMMIT_MARKER));
    assert.match(hookText, /check-anti-hardcoding\.mjs/);
    assert.match(hookText, /check-diff-regression-and-tampering\.mjs/);
  } finally {
    rmSync(tempRepo, { recursive: true, force: true });
  }
});

test('4. L1 constitutional parity & DSH sync compatibility hold for cross-model enforcement', () => {
  const invariants = readFileSync(
    path.join(repoRoot, 'skills/pstack-openspec/references/operating-invariants-full.md'),
    'utf8'
  );
  assert.match(invariants, /CROSS_MODEL_ZERO_DOWNGRADE_&_PHYSICAL_HOOK_ENFORCEMENT_AXIOM/);
  assert.match(invariants, /CROSS_MODEL_COLD_BOOT_BYPASS_BLOCKED/);
  assert.match(invariants, /EXTERNAL_MODEL_SILENT_DOWNGRADE_BLOCKED/);
});
