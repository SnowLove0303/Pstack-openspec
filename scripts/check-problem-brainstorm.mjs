import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readGovernanceCorpus } from './governance-corpus.mjs';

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

const HANDOFF_STATES = new Set([
  'PASSED',
  'MECHANICAL_BLOCK',
  'AWAITING_CALLER_COGNITIVE_ACTION',
  'HUMAN_ESCALATION_REQUIRED',
]);
const FIRST_PERSON_CALLER_ACTORS = new Set(['CALLING_AGENT_YOU', 'AGENT_USER_PROXY']);
const VALID_ACTOR_PROVENANCE = new Set(['agent_proxy', 'human']);

/**
 * Validates that mechanical-to-Agent handoffs use an explicit state-machine contract
 * with first-person caller identity binding, mechanical retry lock, and spin-loop
 * circuit breaking rather than ambiguous third-person prose prompts (Axiom 98).
 */
export function validateAgentHandoffStateMachine(contract, attempt = null) {
  const violations = [];
  if (!contract || typeof contract !== 'object') {
    violations.push({
      code: 'INVALID_HANDOFF_STATE_MACHINE_CONTRACT',
      message: 'Mechanical-to-Agent handoff must be a structured state-machine contract object.',
    });
    return { valid: false, violations };
  }

  const state = String(contract.state || '').trim();
  if (!HANDOFF_STATES.has(state)) {
    violations.push({
      code: 'INVALID_HANDOFF_STATE_MACHINE_CONTRACT',
      message: `Invalid handoff state '${state || 'empty'}'; expected one of ${Array.from(HANDOFF_STATES).join(', ')}.`,
    });
    return { valid: false, violations };
  }

  if (state === 'AWAITING_CALLER_COGNITIVE_ACTION') {
    const targetActor = String(contract.targetActor || '').trim();
    if (!FIRST_PERSON_CALLER_ACTORS.has(targetActor)) {
      violations.push({
        code: 'AMBIGUOUS_THIRD_PERSON_AGENT_HANDOFF_BLOCKED',
        message: `targetActor='${targetActor || 'empty'}' must explicitly bind CALLING_AGENT_YOU or AGENT_USER_PROXY instead of ambiguous third-person prose.`,
      });
    }

    const forbidden = Array.isArray(contract.forbiddenActions)
      ? contract.forbiddenActions.map((a) => String(a || '').trim())
      : [];
    if (!forbidden.includes('RETRY_MECHANICAL_STEP')) {
      violations.push({
        code: 'MISSING_MECHANICAL_RETRY_LOCK_BLOCKED',
        message: 'AWAITING_CALLER_COGNITIVE_ACTION contract must forbid RETRY_MECHANICAL_STEP until cognitive artifact is produced.',
      });
    }

    if (!String(contract.requiredCognitiveArtifact || '').trim()) {
      violations.push({
        code: 'MISSING_HANDOFF_RESUME_ARTIFACT_BLOCKED',
        message: 'AWAITING_CALLER_COGNITIVE_ACTION contract must specify requiredCognitiveArtifact.',
      });
    }

    if (attempt && typeof attempt === 'object') {
      const action = String(attempt.action || '').trim();
      if (action === 'PREP_SCRIPT_COMPLETED' || attempt.onlyPrepReportGenerated === true) {
        violations.push({
          code: 'PREP_ARTIFACT_NOT_AUDIT_COMPLETION_BLOCKED',
          message: 'Mechanical prep/export script output is only an input artifact and cannot satisfy AWAITING_CALLER_COGNITIVE_ACTION.',
        });
      } else if (action === 'RETRY_MECHANICAL_STEP' && attempt.hasValidCognitiveArtifact !== true) {
        violations.push({
          code: 'AGENT_IDENTITY_DRIFT_SPIN_BLOCKED',
          message: 'Caller Agent attempted RETRY_MECHANICAL_STEP while AWAITING_CALLER_COGNITIVE_ACTION without a verified cognitive artifact.',
        });
      } else if (action === 'RESUME_WITH_COGNITIVE_ARTIFACT') {
        if (attempt.hasValidCognitiveArtifact !== true) {
          violations.push({
            code: 'MISSING_HANDOFF_RESUME_ARTIFACT_BLOCKED',
            message: 'Cannot resume from AWAITING_CALLER_COGNITIVE_ACTION without hasValidCognitiveArtifact=true.',
          });
        }
        const provenance = String(attempt.actorProvenance || '').trim();
        if (!VALID_ACTOR_PROVENANCE.has(provenance)) {
          violations.push({
            code: 'AGENT_IDENTITY_PROVENANCE_MISSING_BLOCKED',
            message: `actorProvenance='${provenance || 'empty'}' must be 'agent_proxy' or 'human'.`,
          });
        }
      }
    }
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

/**
 * Validates that cognitive approval submissions are authentic, itemized semantic
 * judgments rather than bulk loop-forged boilerplate stamps (Axiom 86 / Axiom 98).
 */
export function validateCognitiveApprovalAuthenticity(submission) {
  const violations = [];
  if (!submission || typeof submission !== 'object' || !Array.isArray(submission.items)) {
    violations.push({
      code: 'BULK_FORGED_COGNITIVE_APPROVAL_BLOCKED',
      message: 'Cognitive approval submission must be a structured object with an items array.',
    });
    return { valid: false, violations };
  }

  if (submission.generatedByLoopScript === true) {
    violations.push({
      code: 'BULK_FORGED_COGNITIVE_APPROVAL_BLOCKED',
      message: 'Approval flags generated by a bulk loop script are forbidden; perform genuine itemized semantic review.',
    });
  }

  const items = submission.items;
  if (items.length >= 5) {
    const uniqueNotes = new Set(
      items.map((it) => String(it?.decisionRationale || it?.note || it?.rationale || '').trim())
    );
    if (uniqueNotes.size <= 1) {
      violations.push({
        code: 'BULK_FORGED_COGNITIVE_APPROVAL_BLOCKED',
        message: `All ${items.length} items share identical/empty boilerplate approval text; bulk-forged cognitive signoff rejected.`,
      });
    }
  }

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const hasConflict = it?.hasSemanticConflict === true || Boolean(String(it?.conflictReason || '').trim());
    if (hasConflict && !String(it?.decisionRationale || '').trim()) {
      violations.push({
        code: 'UNRESOLVED_SEMANTIC_CONFLICT_BLOCKED',
        message: `Item[${i}] has a flagged semantic conflict but no itemized decisionRationale.`,
      });
    }
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

const SCRIPT_APPROVAL_FLAG_RE = /\b(?:confirmedByAgent|reviewedByAgent|resolvedByAgent|approvedByAgent)\s*[:=]\s*true\b/;
const SCRIPT_HARDCODED_VERDICT_RE = /\b(?:status|auditVerdict|verdict)\s*[:=]\s*['"](?:CONFIRMED|APPROVED)['"]/;

/**
 * Scans scripts (including transient scratch scripts) for attempts to substitute
 * mechanical scripting for Agent cognitive duties—such as setting Agent approval
 * flags or hardcoding CONFIRMED/APPROVED verdicts (COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED).
 */
export function scanScriptSubstitutingCognition(sourceCode, filePath = 'script.mjs') {
  const violations = [];
  const normalized = String(filePath || '').replace(/\\/g, '/');
  if (normalized.endsWith('check-problem-brainstorm.mjs')) {
    return { valid: true, violations };
  }

  const lines = String(sourceCode || '').split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*\/\//.test(line)) continue;
    if (SCRIPT_APPROVAL_FLAG_RE.test(line) || SCRIPT_HARDCODED_VERDICT_RE.test(line)) {
      violations.push({
        code: 'COGNITIVE_DELEGATION_TO_SCRIPT_BLOCKED',
        file: filePath,
        line: i + 1,
        message: `Line ${i + 1} sets Agent cognitive approval/verdict inside a script. Cognitive duties cannot be delegated to scripts.`,
      });
    }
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
    const isEntry = relPath === 'GEMINI.md';
    const content = isEntry ? readGovernanceCorpus(repoRoot) : readFileSync(absPath, 'utf8');
    const label = isEntry ? 'governance corpus' : relPath;
    for (const token of AXIOM_79_REQUIRED_TOKENS) {
      if (!content.includes(token)) {
        violations.push(`${label} missing Axiom 79 token: ${token}`);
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
