import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { validateGate1Audit } from '../scripts/check-problem-ledger-ruling.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

test('/gate1-audit blocks when Gate 1 .md or raw user prompts were not reloaded', () => {
  const missingReload = validateGate1Audit({
    gate1DocReloaded: false,
    rawUserPromptsReloaded: false,
    gate1ItemIds: ['REQ-01'],
    auditedItems: [{ id: 'REQ-01', status: 'resolved', observedEvidence: 'Verified in output' }],
  });
  assert.equal(missingReload.valid, false);
  assert.ok(missingReload.violations.some((v) => v.code === 'GATE1_BASELINE_RELOAD_MISSING_BLOCKED'));
});

test('/gate1-audit blocks evaporated or unresolved Gate 1 items', () => {
  const evaporated = validateGate1Audit({
    gate1DocReloaded: true,
    rawUserPromptsReloaded: true,
    gate1ItemIds: ['REQ-01', 'REQ-02', 'ISSUE-01'],
    auditedItems: [
      { id: 'REQ-01', status: 'resolved', observedEvidence: 'output/a.md verified' },
      { id: 'REQ-02', status: 'unresolved', observedEvidence: '' },
    ],
  });
  assert.equal(evaporated.valid, false);
  assert.ok(evaporated.violations.some((v) => v.code === 'GATE1_ITEM_EVAPORATION_BLOCKED'));
  assert.ok(evaporated.violations.some((v) => v.code === 'GATE1_AUDIT_UNRESOLVED_ITEMS_BLOCKED'));
});

test('/gate1-audit passes on full multi-turn reload and 1:1 itemized resolution', () => {
  const valid = validateGate1Audit({
    gate1DocReloaded: true,
    rawUserPromptsReloaded: true,
    gate1ItemIds: ['REQ-01', 'REQ-02', 'ISSUE-01'],
    auditedItems: [
      { id: 'REQ-01', status: 'resolved', observedEvidence: 'Checked final output section 1.' },
      { id: 'REQ-02', status: 'resolved', observedEvidence: 'Checked multi-turn appended directive in final output.' },
      { id: 'ISSUE-01', status: 'waived', waiverRationale: 'User explicitly deferred ISSUE-01 to next release.' },
    ],
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.violations.length, 0);
});

test('/gate1-audit workflow and /ps-guide entry exist', () => {
  const workflowPath = path.join(REPO_ROOT, 'workflows', 'gate1-audit.md');
  assert.ok(fs.existsSync(workflowPath), 'workflows/gate1-audit.md must exist');
  const wf = fs.readFileSync(workflowPath, 'utf8');
  assert.ok(wf.includes('validateGate1Audit'), 'workflows/gate1-audit.md must reference validateGate1Audit');

  const guide = fs.readFileSync(path.join(REPO_ROOT, 'workflows', 'ps-guide.md'), 'utf8');
  assert.ok(guide.includes('/gate1-audit'), 'workflows/ps-guide.md must register /gate1-audit');
});
