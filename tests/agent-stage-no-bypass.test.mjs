import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  validateAgentStageExecutionProof,
  validateChallengeEscalationAndMemory,
  validateZeroGateBypass,
} from '../scripts/check-problem-brainstorm.mjs';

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

test('validateChallengeEscalationAndMemory blocks missing Why, recurrence prevention, itemized audit, or project memory', () => {
  const missing = validateChallengeEscalationAndMemory({
    whyRootCause: '',
    recurrencePrevention: '',
    itemizedAuditResults: [],
    projectMemoryPersisted: false,
    projectMemoryPath: '',
  });
  assert.equal(missing.valid, false);
  assert.ok(
    missing.violations.some((v) => v.code === 'SYSTEMIC_WHY_OR_AUDIT_MISSING_BLOCKED')
  );
  assert.ok(
    missing.violations.some((v) => v.code === 'PROJECT_MEMORY_PERSISTENCE_MISSING_BLOCKED')
  );

  const valid = validateChallengeEscalationAndMemory({
    whyRootCause: 'Agent treated challenge as isolated symptom instead of checking universal control plane',
    recurrencePrevention: 'Added Axiom 88 + L2 guard validateChallengeEscalationAndMemory',
    itemizedAuditResults: ['ISSUE-01: verified PASS', 'Sibling site: verified PASS'],
    projectMemoryPersisted: true,
    projectMemoryPath: 'docs/project-memory.md',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.violations.length, 0);
});

test('validateZeroGateBypass blocks gate bypass for solution-design and mutations while allowing pure read-only investigation', () => {
  const solutionBypass = validateZeroGateBypass({
    taskKind: 'solution_design',
    hasFileOrStateWrites: false,
    gate1Confirmed: false,
    gate2Approved: false,
  });
  assert.equal(solutionBypass.valid, false);
  assert.ok(solutionBypass.violations.some((v) => v.code === 'GATE_BYPASS_FORBIDDEN_BLOCKED'));

  const fastPathAbuse = validateZeroGateBypass({
    taskKind: 'code_change',
    hasFileOrStateWrites: true,
    gateBypassed: true,
    gate1Confirmed: true,
    gate2Approved: false,
  });
  assert.equal(fastPathAbuse.valid, false);
  assert.ok(fastPathAbuse.violations.some((v) => v.code === 'GATE_BYPASS_FORBIDDEN_BLOCKED'));

  const readOnlyInvestigation = validateZeroGateBypass({
    taskKind: 'investigation',
    hasFileOrStateWrites: false,
    gate1Confirmed: false,
    gate2Approved: false,
  });
  assert.equal(readOnlyInvestigation.valid, true);

  const gatedSolution = validateZeroGateBypass({
    taskKind: 'solution_design',
    hasFileOrStateWrites: true,
    gate1Confirmed: true,
    gate2Approved: true,
  });
  assert.equal(gatedSolution.valid, true);
});
