import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { validateMechanicalAuditDisposition } from '../scripts/check-blind-audit.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

test('blocks blindly trusting mechanical audit results without code-logic and universality analysis', () => {
  const blind = validateMechanicalAuditDisposition({
    findings: [
      {
        findingId: 'MECH-01',
        blindlyFollowedMechanical: true,
        codeAnchor: '',
        actualCodeLogicAnalysis: '',
        generalityAssessment: '',
        disposition: '',
      },
    ],
  });
  assert.equal(blind.valid, false);
  assert.ok(blind.violations.some((v) => v.code === 'BLIND_MECHANICAL_AUDIT_TRUST_BLOCKED'));
});

test('blocks patching source code to appease a stale mechanical false positive', () => {
  const appeased = validateMechanicalAuditDisposition({
    findings: [
      {
        findingId: 'MECH-02',
        blindlyFollowedMechanical: false,
        codeAnchor: 'src/protocol.mjs:12',
        actualCodeLogicAnalysis: 'Category 4 protocol constant is domain-neutral and required by parser.',
        generalityAssessment: 'Class D / Category 4 invariant; removing or splitting it degrades generality.',
        disposition: 'FALSE_POSITIVE_STALE_MECHANICAL_RULE',
        sourceCodePatchedToAppease: true,
      },
    ],
  });
  assert.equal(appeased.valid, false);
  assert.ok(appeased.violations.some((v) => v.code === 'STALE_MECHANICAL_RULE_BLIND_PATCH_BLOCKED'));
});

test('accepts verified TRUE_POSITIVE and FALSE_POSITIVE_STALE_MECHANICAL_RULE dispositions', () => {
  const valid = validateMechanicalAuditDisposition({
    findings: [
      {
        findingId: 'MECH-01',
        blindlyFollowedMechanical: false,
        codeAnchor: 'src/core.mjs:42',
        actualCodeLogicAnalysis: 'Confirmed hardcoded business entity map embedded in L2 core.',
        generalityAssessment: 'Class B policy mapping; moved to L1 external schema.',
        disposition: 'TRUE_POSITIVE',
        sourceCodePatchedToAppease: false,
      },
      {
        findingId: 'MECH-02',
        blindlyFollowedMechanical: false,
        codeAnchor: 'src/protocol.mjs:12',
        actualCodeLogicAnalysis: 'Outdated regex in mechanical guard misclassified Category 4 magic header.',
        generalityAssessment: 'Valid Category 4 protocol invariant; source preserved untouched.',
        disposition: 'FALSE_POSITIVE_STALE_MECHANICAL_RULE',
        sourceCodePatchedToAppease: false,
      },
    ],
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.violations.length, 0);
});

test('verifies anti-blind-trust rules are codified in mech-audit workflow, ortho-audit, and GEMINI.md', () => {
  const mechWorkflow = fs.readFileSync(path.join(REPO_ROOT, 'workflows', 'mech-audit.md'), 'utf8');
  assert.ok(mechWorkflow.includes('TRUE_POSITIVE'));
  assert.ok(mechWorkflow.includes('FALSE_POSITIVE_STALE_MECHANICAL_RULE'));

  const orthoSkill = fs.readFileSync(path.join(REPO_ROOT, 'skills', 'ortho-audit', 'SKILL.md'), 'utf8');
  assert.ok(orthoSkill.includes('validateMechanicalAuditDisposition'));

  const geminiMd = fs.readFileSync(path.join(REPO_ROOT, 'GEMINI.md'), 'utf8');
  assert.ok(geminiMd.includes('严禁盲从'));
});
