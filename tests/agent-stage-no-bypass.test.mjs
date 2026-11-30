import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validateAgentStageExecutionProof } from '../scripts/check-problem-brainstorm.mjs';

test('validateAgentStageExecutionProof blocks mechanical script bypass and forged signatures on Agent-owned stages', () => {
  const bypassed = validateAgentStageExecutionProof({
    stages: [
      {
        stageName: 'cognitive-classification',
        owner: 'agent',
        executionMode: 'mechanical_script_fallback',
        scriptForgedSignature: true,
        strategyAnchors: [],
        cognitiveModifications: [],
      },
    ],
  });
  assert.equal(bypassed.valid, false);
  assert.ok(bypassed.violations.some((v) => v.code === 'COGNITIVE_STAGE_BYPASSED_BLOCKED'));
});

test('validateAgentStageExecutionProof blocks missing direct reference-artifact parity and missing problem ledger', () => {
  const missingParity = validateAgentStageExecutionProof({
    stages: [
      {
        stageName: 'cognitive-classification',
        owner: 'agent',
        executionMode: 'agent_cognitive',
        strategyAnchors: ['policy-db#rule-1'],
        cognitiveModifications: ['Normalized hierarchy levels and sibling alignment'],
      },
    ],
    hasReferenceStandard: true,
    directOutputInspected: false,
    referenceParitySummary: '',
    isProblemTask: true,
    issueLedgerIds: [],
  });
  assert.equal(missingParity.valid, false);
  assert.ok(
    missingParity.violations.some((v) => v.code === 'REFERENCE_ARTIFACT_PARITY_MISSING_BLOCKED')
  );
  assert.ok(missingParity.violations.some((v) => v.code === 'PROBLEM_LEDGER_BYPASSED_BLOCKED'));
});

test('validateAgentStageExecutionProof passes when Agent-owned stage, problem ledger, and reference parity are all verified', () => {
  const valid = validateAgentStageExecutionProof({
    stages: [
      {
        stageName: 'cognitive-classification',
        owner: 'agent',
        executionMode: 'agent_cognitive',
        scriptForgedSignature: false,
        strategyAnchors: ['user_policies#preset-default', 'user_label_mappings#table'],
        cognitiveModifications: ['Restored missing parent hierarchy', 'Unified sibling wrap alignment'],
      },
    ],
    hasReferenceStandard: true,
    directOutputInspected: true,
    referenceParitySummary: 'Directly inspected final XML/output against reference standard; all sections match.',
    isProblemTask: true,
    issueLedgerIds: ['ISSUE-01', 'ISSUE-02'],
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.violations.length, 0);
});
