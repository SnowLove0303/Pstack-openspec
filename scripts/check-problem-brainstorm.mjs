import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// @PROTOCOL_INVARIANT_ALLOWLIST
export const AXIOM_79_REQUIRED_TOKENS = [
  'SYSTEMIC_PROBLEM_BRAINSTORM_&_STRUCTURAL_PREVENTION_AXIOM',
  'POTETO_CORRECT_FOUR_TIER_ESCALATION_ROUTE',
  'ENCODE_LESSONS_IN_STRUCTURE_MANDATE',
  'PRE_REMEDIATION_FIVE_DIM_BRAINSTORM_GATE',
  'CONSECUTIVE_FAILURE_PREMISE_ATTACK_TRIGGER',
  'HISTORICAL_FAILURE_COUNTEREXAMPLE_PROOF_MANDATE',
  'AXIOM_79_PARITY_&_BRAINSTORM_ENFORCEMENT_STANDARD',
  'BRAINSTORM_LAYER_SKIPPED_BLOCKED',
  'UNATTENDED_MECHANICAL_SEMANTIC_PIPELINE_BLOCKED',
  'LOWER_TIER_DOWNGRADE_UNJUSTIFIED_BLOCKED',
  'HISTORICAL_COUNTEREXAMPLE_UNPROVEN_BLOCKED',
];

const REQUIRED_BRAINSTORM_DIMENSIONS = [
  'symptomToSystemicRootCause',
  'universalPrinciple',
  'analogousBlastRadius',
  'multiTierOptions',
  'controlPlaneBoundaryCheck',
];

const VALID_TIERS = new Set(['L1', 'L2', 'L3', 'L4']);

/**
 * Validates that a problem-handling record completed the 5-dimension systemic brainstorm,
 * audited mechanical-vs-cognitive pipeline boundaries, justified any tier below L1,
 * proved the check on a real historical failure, and falsified premises after >=2 failures.
 */
export function validateProblemBrainstormRecord(record) {
  const violations = [];
  if (!record || typeof record !== 'object') {
    violations.push({
      code: 'BRAINSTORM_LAYER_SKIPPED_BLOCKED',
      message: 'Problem-handling record must be an object containing the 5 brainstorm dimensions.',
    });
    return { valid: false, violations };
  }

  for (const dim of REQUIRED_BRAINSTORM_DIMENSIONS) {
    const val = record[dim];
    const hasContent = Array.isArray(val) ? val.length > 0 : Boolean(String(val || '').trim());
    if (!hasContent) {
      violations.push({
        code: 'BRAINSTORM_LAYER_SKIPPED_BLOCKED',
        message: `Missing required brainstorm dimension: ${dim}.`,
      });
    }
  }

  if (record.unattendedMechanicalSemanticPipeline === true && record.agentCognitiveGateAdded !== true) {
    violations.push({
      code: 'UNATTENDED_MECHANICAL_SEMANTIC_PIPELINE_BLOCKED',
      message: 'Semantic/judgment-sensitive stage cannot remain an unattended deterministic script pipeline; add an Agent Cognitive Gate.',
    });
  }

  const tier = String(record.selectedTier || '').trim().toUpperCase();
  if (!VALID_TIERS.has(tier)) {
    violations.push({
      code: 'LOWER_TIER_DOWNGRADE_UNJUSTIFIED_BLOCKED',
      message: `selectedTier must be one of L1, L2, L3, L4 (received: "${record.selectedTier || ''}").`,
    });
  } else if (tier !== 'L1' && !String(record.higherTierRejectionReason || '').trim()) {
    violations.push({
      code: 'LOWER_TIER_DOWNGRADE_UNJUSTIFIED_BLOCKED',
      message: `selectedTier ${tier} requires explicit higherTierRejectionReason explaining why L1 architecture could not eliminate the class.`,
    });
  }

  if (record.historicalCounterexampleProven !== true) {
    violations.push({
      code: 'HISTORICAL_COUNTEREXAMPLE_UNPROVEN_BLOCKED',
      message: 'New structural check must be proven to fail on a real historical failure sample.',
    });
  }

  if (Number(record.consecutiveFailures || 0) >= 2 && record.premiseFalsified !== true) {
    violations.push({
      code: 'BRAINSTORM_LAYER_SKIPPED_BLOCKED',
      message: 'Two or more consecutive failures sharing a premise require explicit premise falsification (attack-the-premise).',
    });
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

/**
 * Validates that Agent-owned workflow stages were not bypassed by deterministic scripts
 * or forged review flags, problem feedback entered the atomic issue ledger, and
 * reference-artifact parity was directly inspected on the real final output (Axiom 86).
 */
export function validateAgentStageExecutionProof(proof) {
  const violations = [];
  if (!proof || typeof proof !== 'object') {
    violations.push({
      code: 'COGNITIVE_STAGE_BYPASSED_BLOCKED',
      message: 'Workflow execution proof must be a structured object.',
    });
    return { valid: false, violations };
  }

  const stages = Array.isArray(proof.stages) ? proof.stages : [];
  const agentStages = stages.filter((s) => String(s?.owner || '').toLowerCase() === 'agent');
  if (agentStages.length === 0 && proof.requiresAgentStage === true) {
    violations.push({
      code: 'COGNITIVE_STAGE_BYPASSED_BLOCKED',
      message: 'Workflow requires at least one Agent-owned stage record.',
    });
  }

  for (const stage of agentStages) {
    const stageName = String(stage.stageName || 'unnamed-stage');
    const mode = String(stage.executionMode || '').toLowerCase();
    const anchors = Array.isArray(stage.strategyAnchors)
      ? stage.strategyAnchors.map((a) => String(a || '').trim()).filter(Boolean)
      : [];
    const mods = Array.isArray(stage.cognitiveModifications)
      ? stage.cognitiveModifications.map((m) => String(m || '').trim()).filter(Boolean)
      : [];

    if (
      mode !== 'agent_cognitive' ||
      stage.scriptForgedSignature === true ||
      anchors.length === 0 ||
      mods.length === 0
    ) {
      violations.push({
        code: 'COGNITIVE_STAGE_BYPASSED_BLOCKED',
        message: `Agent-owned stage '${stageName}' cannot be bypassed by script defaults, forged flags, or zero-anchor/zero-modification execution.`,
      });
    }
  }

  if (proof.hasReferenceStandard === true) {
    const summary = String(proof.referenceParitySummary || '').trim();
    if (proof.directOutputInspected !== true || !summary) {
      violations.push({
        code: 'REFERENCE_ARTIFACT_PARITY_MISSING_BLOCKED',
        message: 'When a reference standard exists, agent must directly inspect the final output and record parity evidence.',
      });
    }
  }

  if (proof.isProblemTask === true) {
    const issues = Array.isArray(proof.issueLedgerIds)
      ? proof.issueLedgerIds.map((id) => String(id || '').trim()).filter(Boolean)
      : [];
    if (issues.length === 0) {
      violations.push({
        code: 'PROBLEM_LEDGER_BYPASSED_BLOCKED',
        message: 'Problem tasks must record atomic [ISSUE-xx] ledger IDs instead of bypassing problem-task tracking.',
      });
    }
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

/**
 * Validates that user questions, challenges, or frustration signals are escalated as
 * systemic universal issues with Why root cause, recurrence prevention, itemized
 * audit checks, and persisted project memory (Axiom 88).
 */
export function validateChallengeEscalationAndMemory(record) {
  const violations = [];
  if (!record || typeof record !== 'object') {
    violations.push({
      code: 'SYSTEMIC_WHY_OR_AUDIT_MISSING_BLOCKED',
      message: 'Challenge escalation record must be a structured object.',
    });
    return { valid: false, violations };
  }

  if (!String(record.whyRootCause || '').trim()) {
    violations.push({
      code: 'SYSTEMIC_WHY_OR_AUDIT_MISSING_BLOCKED',
      message: 'Must provide universal whyRootCause analysis explaining why the issue occurred.',
    });
  }

  if (!String(record.recurrencePrevention || '').trim()) {
    violations.push({
      code: 'SYSTEMIC_WHY_OR_AUDIT_MISSING_BLOCKED',
      message: 'Must specify concrete structural recurrencePrevention measures.',
    });
  }

  const audits = Array.isArray(record.itemizedAuditResults)
    ? record.itemizedAuditResults.map((a) => String(a || '').trim()).filter(Boolean)
    : [];
  if (audits.length === 0) {
    violations.push({
      code: 'SYSTEMIC_WHY_OR_AUDIT_MISSING_BLOCKED',
      message: 'Must report itemizedAuditResults verifying each problem and analogous site.',
    });
  }

  if (record.projectMemoryPersisted !== true || !String(record.projectMemoryPath || '').trim()) {
    violations.push({
      code: 'PROJECT_MEMORY_PERSISTENCE_MISSING_BLOCKED',
      message: 'Must persist root cause, universal guard, and audit checklist into project memory.',
    });
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

/**
 * Validates that Ps-openspec Gate 1 and Gate 2 are never bypassed under any
 * circumstances—including solution-design/planning tasks, refactors, fixes, or
 * Fast-Path abuse. Only pure read-only investigation with zero writes is exempt (Axiom 91).
 */
export function validateZeroGateBypass(record) {
  const violations = [];
  if (!record || typeof record !== 'object') {
    violations.push({
      code: 'GATE_BYPASS_FORBIDDEN_BLOCKED',
      message: 'Gate compliance record must be a structured object.',
    });
    return { valid: false, violations };
  }

  const taskKind = String(record.taskKind || '').trim().toLowerCase();
  const isPureReadOnlyInvestigation =
    taskKind === 'investigation' && record.hasFileOrStateWrites !== true;

  if (isPureReadOnlyInvestigation) {
    return { valid: true, violations };
  }

  if (record.gateBypassed === true || record.gate1Confirmed !== true || record.gate2Approved !== true) {
    violations.push({
      code: 'GATE_BYPASS_FORBIDDEN_BLOCKED',
      message: `Task kind '${taskKind || 'unknown'}' cannot bypass Ps-openspec Gate 1 or Gate 2 under any circumstances.`,
    });
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

/**
 * Validates that any Ps-openspec maintenance/rule change includes a realistic
 * 4-dimension Harness Enforcement Assessment (Axiom 93), blocking paper-only prose rules.
 */
export function validateHarnessEnforcementAssessment(evidence) {
  const violations = [];
  if (!evidence || typeof evidence !== 'object') {
    violations.push({
      code: 'HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED',
      message: 'Maintenance change requires a structured Harness Enforcement Assessment object.',
    });
    return { valid: false, violations };
  }

  const reachability = String(evidence.reachabilityPath || '').trim();
  const antiBypass = String(evidence.antiBypassLayer || '').trim();
  const crossHarness = String(evidence.crossHarnessMapping || '').trim();
  const falsifiable = String(evidence.falsifiableTest || '').trim();

  if (!reachability) {
    violations.push({
      code: 'HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED',
      message: 'Missing reachabilityPath explaining how Antigravity/other harnesses load this constraint.',
    });
  }

  const isProseOnly = !antiBypass || /^(?:prose|prose-only|doc|markdown|none)$/i.test(antiBypass);
  if (isProseOnly) {
    violations.push({
      code: 'HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED',
      message: `antiBypassLayer='${antiBypass || 'empty'}' is insufficient; must specify L1, L2, Workflow, Hook, or Schema enforcement.`,
    });
  }

  if (!crossHarness) {
    violations.push({
      code: 'HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED',
      message: 'Missing crossHarnessMapping for Antigravity and other agent harnesses.',
    });
  }

  if (!falsifiable) {
    violations.push({
      code: 'HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED',
      message: 'Missing falsifiableTest proving a non-compliant agent is intercepted.',
    });
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

function runCli() {
  const repoRoot = process.cwd();
  const mirrorPaths = [
    'GEMINI.md',
    'skills/pstack-openspec/SKILL.md',
    'skills/ai-harness-openspec/SKILL.md',
  ];
  const violations = [];

  for (const relPath of mirrorPaths) {
    const absPath = path.join(repoRoot, relPath);
    if (!existsSync(absPath)) {
      violations.push(`Missing constitutional mirror: ${relPath}`);
      continue;
    }
    const content = readFileSync(absPath, 'utf8');
    for (const token of AXIOM_79_REQUIRED_TOKENS) {
      if (!content.includes(token)) {
        violations.push(`${relPath} missing Axiom 79 token: ${token}`);
      }
    }
  }

  const workerPath = path.join(repoRoot, 'worker.md');
  if (!existsSync(workerPath)) {
    violations.push('Missing worker.md');
  } else {
    const workerContent = readFileSync(workerPath, 'utf8');
    for (const token of [
      'SYSTEMIC_PROBLEM_BRAINSTORM_&_STRUCTURAL_PREVENTION_AXIOM',
      'PRE_REMEDIATION_FIVE_DIM_BRAINSTORM_GATE',
      'UNATTENDED_MECHANICAL_SEMANTIC_PIPELINE_BLOCKED',
      'LOWER_TIER_DOWNGRADE_UNJUSTIFIED_BLOCKED',
      'HISTORICAL_COUNTEREXAMPLE_UNPROVEN_BLOCKED',
    ]) {
      if (!workerContent.includes(token)) {
        violations.push(`worker.md missing Axiom 79 token: ${token}`);
      }
    }
  }

  console.log('=== Automated L2 Systemic Problem-Brainstorm & Structural Prevention Guard ===');
  if (violations.length > 0) {
    for (const v of violations) {
      console.error(`[FAIL] ${v}`);
    }
    process.exit(1);
  }

  console.log('[PASS] Axiom 79 parity & 5-dim brainstorm enforcement verified across 3 mirrors + worker.md (Exit Code 0).');
  process.exit(0);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  runCli();
}
