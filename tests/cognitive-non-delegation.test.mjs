import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { scanScriptSubstitutingCognition } from '../scripts/check-problem-brainstorm.mjs';
import { auditFilesForHardcoding } from '../scripts/check-anti-hardcoding.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

test('scanScriptSubstitutingCognition blocks scratch/loop scripts forging Agent cognitive approvals', () => {
  const forgedScript = `
    for (const item of items) {
      item.agentReview = { status: 'CONFIRMED', confirmedByAgent: true };
    }
    cls.__review_meta__ = { reviewedByAgent: true };
  `;
  const res = scanScriptSubstitutingCognition(forgedScript, 'scratch/approve_cls.mjs');
  assert.equal(res.valid, false);
  assert.ok(res.violations.some((v) => v.code === 'COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED'));
});

test('scanScriptSubstitutingCognition allows read-only extraction and schema validation scripts', () => {
  const cleanScript = `
    export function extractConflicts(nodes) {
      return nodes.filter((n) => /^\\d+\\.\\d+/.test(n.text) && n.role === 'EXPLANATION');
    }
  `;
  const res = scanScriptSubstitutingCognition(cleanScript, 'scripts/extract_conflicts.mjs');
  assert.equal(res.valid, true);
  assert.equal(res.violations.length, 0);
});

test('auditFilesForHardcoding CLI pipeline catches script-forged cognitive approvals E2E', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ps-cog-nondeleg-'));
  try {
    fs.writeFileSync(
      path.join(tmpDir, 'approve_batch.mjs'),
      `export function approveAll(list) { return list.map(x => ({ ...x, approvedByAgent: true })); }\n`,
      'utf8'
    );
    const res = auditFilesForHardcoding(['approve_batch.mjs'], tmpDir);
    assert.equal(res.valid, false);
    assert.ok(res.violations.some((v) => v.code === 'COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED'));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('L1 mirrors codify COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED', () => {
  const ortho = fs.readFileSync(path.join(REPO_ROOT, 'skills', 'ortho-audit', 'SKILL.md'), 'utf8');
  assert.ok(ortho.includes('COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED'));

  const full = fs.readFileSync(
    path.join(REPO_ROOT, 'skills', 'pstack-openspec', 'references', 'operating-invariants-full.md'),
    'utf8'
  );
  assert.ok(full.includes('COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED'));
});
