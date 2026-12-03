import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  validateAgentHandoffStateMachine,
  validateCognitiveApprovalAuthenticity,
} from '../scripts/check-problem-brainstorm.mjs';
import { validateBlindAuditTrail } from '../scripts/check-blind-audit.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

test('blocks bulk loop-forged boilerplate cognitive approvals (anti-approve_cls.mjs guard)', () => {
  const bulkBoilerplate = validateCognitiveApprovalAuthenticity({
    generatedByLoopScript: false,
    items: Array.from({ length: 10 }, (_, idx) => ({
      id: idx + 1,
      confirmedByAgent: true,
      note: 'Reviewed by Agent against context1_recognition.md',
    })),
  });
  assert.equal(bulkBoilerplate.valid, false);
  assert.ok(bulkBoilerplate.violations.some((v) => v.code === 'BULK_FORGED_COGNITIVE_APPROVAL_BLOCKED'));

  const loopScript = validateCognitiveApprovalAuthenticity({
    generatedByLoopScript: true,
    items: [{ id: 1, decisionRationale: 'Checked item 1' }],
  });
  assert.equal(loopScript.valid, false);
  assert.ok(loopScript.violations.some((v) => v.code === 'BULK_FORGED_COGNITIVE_APPROVAL_BLOCKED'));

  const unresolvedConflict = validateCognitiveApprovalAuthenticity({
    items: [
      { id: 1, hasSemanticConflict: true, decisionRationale: '' },
    ],
  });
  assert.equal(unresolvedConflict.valid, false);
  assert.ok(unresolvedConflict.violations.some((v) => v.code === 'UNRESOLVED_SEMANTIC_CONFLICT_BLOCKED'));
});

test('accepts genuine itemized cognitive approval with distinct semantic rationales', () => {
  const genuine = validateCognitiveApprovalAuthenticity({
    generatedByLoopScript: false,
    items: [
      { id: 1, hasSemanticConflict: true, decisionRationale: '2.2 sequenced label restored to SEQUENCED_LABEL (lvl 0).' },
      { id: 2, hasSemanticConflict: false, decisionRationale: '2.1 GHS hazard classification confirmed as VALUE_LINE.' },
      { id: 3, hasSemanticConflict: false, decisionRationale: '2.3 hazard statement split from GB 12268 explanation.' },
      { id: 4, hasSemanticConflict: false, decisionRationale: '3.2 composition table mapped to MULTI_COL_DATA.' },
      { id: 5, hasSemanticConflict: false, decisionRationale: '8.2 PPE sub-labels verified against preset topology.' },
    ],
  });
  assert.equal(genuine.valid, true);
  assert.equal(genuine.violations.length, 0);
});

test('blocks treating mechanical prep-script output as Agent cognitive audit completion', () => {
  const prepOnly = validateAgentHandoffStateMachine(
    {
      state: 'AWAITING_CALLER_COGNITIVE_ACTION',
      targetActor: 'CALLING_AGENT_YOU',
      forbiddenActions: ['RETRY_MECHANICAL_STEP'],
      requiredCognitiveArtifact: '.harness/context3-audit-verdict.json',
    },
    {
      action: 'PREP_SCRIPT_COMPLETED',
      onlyPrepReportGenerated: true,
    }
  );
  assert.equal(prepOnly.valid, false);
  assert.ok(prepOnly.violations.some((v) => v.code === 'PREP_ARTIFACT_NOT_AUDIT_COMPLETION_BLOCKED'));
});

test('blocks stale audit after deliverable regeneration and blocks delivery with open issues', () => {
  const staleAndOpen = validateBlindAuditTrail({
    executorId: 'worker-1',
    auditorId: 'auditor-pro-1',
    witnesses: [
      {
        requirementId: 'REQ-01',
        artifactPath: 'output/model/final.docx',
        observedSlice: 'Section 2.2 label verified as SEQUENCED_LABEL',
        verdict: 'PASS',
      },
    ],
    adversarialProbes: ['Checked Section 2.2 and Section 3 grid alignment'],
    auditedArtifactDigest: 'sha256:old-digest',
    outputArtifactDigest: 'sha256:new-digest',
    regeneratedAfterAudit: true,
    openIssueIds: ['ISSUE-03', 'ISSUE-07'],
  });
  assert.equal(staleAndOpen.valid, false);
  assert.ok(staleAndOpen.violations.some((v) => v.code === 'ARTIFACT_REGENERATION_AUDIT_STALE_BLOCKED'));
  assert.ok(staleAndOpen.violations.some((v) => v.code === 'UNRESOLVED_LEDGER_ITEMS_BEFORE_DELIVERY_BLOCKED'));
});

test('enforces constitutional parity for stronger cognitive audit enforcement across mirrors', () => {
  const mirrors = [
    'skills/pstack-openspec/references/operating-invariants-full.md',
    'skills/pstack-openspec/SKILL.md',
    'skills/ai-harness-openspec/SKILL.md',
  ];
  for (const rel of mirrors) {
    const content = fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8');
    assert.ok(content.includes('BULK_FORGED_COGNITIVE_APPROVAL_BLOCKED'), `${rel} missing BULK_FORGED_COGNITIVE_APPROVAL_BLOCKED`);
    assert.ok(content.includes('PREP_ARTIFACT_NOT_AUDIT_COMPLETION_BLOCKED'), `${rel} missing PREP_ARTIFACT_NOT_AUDIT_COMPLETION_BLOCKED`);
    assert.ok(content.includes('ARTIFACT_REGENERATION_AUDIT_STALE_BLOCKED'), `${rel} missing ARTIFACT_REGENERATION_AUDIT_STALE_BLOCKED`);
    assert.ok(content.includes('UNRESOLVED_LEDGER_ITEMS_BEFORE_DELIVERY_BLOCKED'), `${rel} missing UNRESOLVED_LEDGER_ITEMS_BEFORE_DELIVERY_BLOCKED`);
  }
});
