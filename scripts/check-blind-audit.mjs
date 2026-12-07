import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PROXY_ONLY_PATTERNS = [
  /^(?:exit\s*code\s*0|passed|tests?\s*pass(?:ed)?|all\s*green|ok|looks\s*good|success|lgtm)$/i,
];

/**
 * Validates a structured blind-audit trail enforcing:
 * 1. Physical isolation between implementer (executorId) and blind auditor (auditorId)
 * 2. Real-artifact witness slicing (rejecting proxy-only claims)
 * 3. Active adversarial falsification probes
 * 4. Bidirectional mechanical audit escalation when blind inspection uncovers defects missed by green mechanical checks
 */
export function validateBlindAuditTrail(trail) {
  const violations = [];

  if (!trail || typeof trail !== 'object') {
    violations.push({
      code: 'INVALID_AUDIT_TRAIL',
      message: 'Audit trail must be a JSON object.',
    });
    return { valid: false, violations };
  }

  if (!trail.executorId || !trail.auditorId || trail.executorId === trail.auditorId) {
    violations.push({
      code: 'SELF_AUDIT_ISOLATION_VIOLATION_BLOCKED',
      message: `Blind auditor must be distinct from executor (executorId=${trail.executorId}, auditorId=${trail.auditorId}).`,
    });
  }

  if (!Array.isArray(trail.witnesses) || trail.witnesses.length === 0) {
    violations.push({
      code: 'PROXY_ONLY_AUDIT_REJECTED',
      message: 'Audit trail must include at least one real-artifact witness entry.',
    });
  } else {
    for (const w of trail.witnesses) {
      const slice = String(w?.observedSlice || '').trim();
      const isProxyOnly = !slice || PROXY_ONLY_PATTERNS.some((re) => re.test(slice));
      if (!w?.artifactPath || isProxyOnly) {
        violations.push({
          code: 'PROXY_ONLY_AUDIT_REJECTED',
          message: `Witness for ${w?.requirementId || 'unknown'} relies on proxy/empty evidence instead of a real artifact slice.`,
        });
      }

      if (trail.mechanicalPassed === true && w?.verdict === 'FAIL' && !w?.mechanicalEscalationGuard) {
        violations.push({
          code: 'MECHANICAL_BLIND_SPOT_UNMITIGATED_BLOCKED',
          message: `Real-artifact defect found on ${w.requirementId} despite green mechanical checks without mechanicalEscalationGuard.`,
        });
      }
    }
  }

  if (!Array.isArray(trail.adversarialProbes) || trail.adversarialProbes.length === 0) {
    violations.push({
      code: 'ADVERSARIAL_PROBE_MISSING_BLOCKED',
      message: 'Blind audit trail must record at least one active adversarial falsification probe.',
    });
  }

  if (trail.orthoAuditSnapshot !== undefined) {
    const snapRes = validateOrthoAuditSnapshot(trail.orthoAuditSnapshot);
    violations.push(...snapRes.violations);
  }

  if (
    trail.regeneratedAfterAudit === true ||
    (trail.outputArtifactDigest &&
      trail.auditedArtifactDigest &&
      trail.outputArtifactDigest !== trail.auditedArtifactDigest)
  ) {
    violations.push({
      code: 'ARTIFACT_REGENERATION_AUDIT_STALE_BLOCKED',
      message: 'Output deliverables were regenerated after the last audit; re-audit the latest artifacts before delivery.',
    });
  }

  if (Array.isArray(trail.openIssueIds) && trail.openIssueIds.length > 0) {
    violations.push({
      code: 'UNRESOLVED_LEDGER_ITEMS_BEFORE_DELIVERY_BLOCKED',
      message: `Cannot deliver with unresolved open issues: ${trail.openIssueIds.join(', ')}.`,
    });
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

/**
 * Validates OrthoAudit snapshot metadata for:
 * - Explicit call-chain scope mode ('incremental' | 'full-chain') & zero silent module exclusions
 * - Freshness lock against post-audit source edits (auditedHead vs currentHead, dirtySourceFilesAfterAudit)
 * - Bidirectional adversarial counter-example probes (FP + FN) for retained conditions
 */
export function validateOrthoAuditSnapshot(snapshot) {
  const violations = [];
  if (!snapshot || typeof snapshot !== 'object') {
    violations.push({
      code: 'INVALID_ORTHO_SNAPSHOT',
      message: 'orthoAuditSnapshot must be an object when provided.',
    });
    return { valid: false, violations };
  }

  if (!['incremental', 'full-chain'].includes(snapshot.scopeMode)) {
    violations.push({
      code: 'CALL_CHAIN_SCOPE_OMISSION_BLOCKED',
      message: `OrthoAudit scopeMode must be 'incremental' or 'full-chain' (got '${snapshot.scopeMode}').`,
    });
  }

  if (Array.isArray(snapshot.excludedModules)) {
    for (const ex of snapshot.excludedModules) {
      const hasZeroRef = typeof ex?.zeroRefProof === 'string' && ex.zeroRefProof.trim().length > 0;
      if (!hasZeroRef && ex?.userApproved !== true) {
        violations.push({
          code: 'CALL_CHAIN_SCOPE_OMISSION_BLOCKED',
          message: `Module '${ex?.module || 'unknown'}' excluded without zeroRefProof or explicit userApproved=true.`,
        });
      }
    }
  }

  if (!snapshot.auditedHead || (snapshot.currentHead && snapshot.currentHead !== snapshot.auditedHead) || Number(snapshot.dirtySourceFilesAfterAudit || 0) > 0) {
    violations.push({
      code: 'AUDIT_STALE_AFTER_EDIT_BLOCKED',
      message: `OrthoAudit verdict is stale (auditedHead=${snapshot.auditedHead}, currentHead=${snapshot.currentHead}, dirtySourceFilesAfterAudit=${snapshot.dirtySourceFilesAfterAudit || 0}).`,
    });
  }

  if (Number(snapshot.retainedConditionCount || 0) > 0) {
    const probes = snapshot.bidirectionalProbes || {};
    const hasFp = Array.isArray(probes.falsePositiveProbes) && probes.falsePositiveProbes.length > 0;
    const hasFn = Array.isArray(probes.falseNegativeProbes) && probes.falseNegativeProbes.length > 0;
    if (!hasFp || !hasFn) {
      violations.push({
        code: 'BIDIRECTIONAL_PROBE_MISSING_BLOCKED',
        message: 'Retained conditions require both falsePositiveProbes and falseNegativeProbes.',
      });
    }
  }

  if (Array.isArray(snapshot.scopedFiles)) {
    const auditedSet = new Set(Array.isArray(snapshot.auditedFiles) ? snapshot.auditedFiles : []);
    const approvedExcluded = new Set(
      (Array.isArray(snapshot.excludedModules) ? snapshot.excludedModules : [])
        .filter((ex) => (typeof ex?.zeroRefProof === 'string' && ex.zeroRefProof.trim().length > 0) || ex?.userApproved === true)
        .map((ex) => ex.module)
    );
    for (const scopedFile of snapshot.scopedFiles) {
      if (!auditedSet.has(scopedFile) && !approvedExcluded.has(scopedFile)) {
        violations.push({
          code: 'FILE_GRANULARITY_OMISSION_BLOCKED',
          message: `Scoped file '${scopedFile}' was omitted from auditedFiles (file-by-file audit required).`,
        });
      }
    }
  }

  if (Array.isArray(snapshot.fileSegments)) {
    for (const entry of snapshot.fileSegments) {
      const file = entry?.file || 'unknown';
      const totalLines = Number(entry?.totalLines);
      const segments = Array.isArray(entry?.segments) ? [...entry.segments] : [];
      if (!Number.isInteger(totalLines) || totalLines < 1 || segments.length === 0) {
        violations.push({
          code: 'CODE_SEGMENT_GAP_BLOCKED',
          message: `File '${file}' must provide valid totalLines (>= 1) and non-empty contiguous segments.`,
        });
        continue;
      }
      segments.sort((a, b) => Number(a?.startLine) - Number(b?.startLine));
      let expectedStart = 1;
      let contiguous = true;
      for (const seg of segments) {
        const s = Number(seg?.startLine);
        const e = Number(seg?.endLine);
        if (!Number.isInteger(s) || !Number.isInteger(e) || s !== expectedStart || e < s) {
          contiguous = false;
          break;
        }
        expectedStart = e + 1;
      }
      if (!contiguous || expectedStart - 1 !== totalLines) {
        violations.push({
          code: 'CODE_SEGMENT_GAP_BLOCKED',
          message: `File '${file}' has uncovered, overlapping, or gapped code segments (expected 1..${totalLines}).`,
        });
      }
    }
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

const VALID_MECHANICAL_DISPOSITIONS = new Set([
  'TRUE_POSITIVE',
  'FALSE_POSITIVE_STALE_MECHANICAL_RULE',
]);

/**
 * Validates that mechanical audit results (red-light findings or green-light passes)
 * are never blindly trusted or appeased; every finding must be verified against
 * universality and actual code logic.
 */
export function validateMechanicalAuditDisposition(report) {
  const violations = [];
  if (!report || typeof report !== 'object' || !Array.isArray(report.findings)) {
    violations.push({
      code: 'BLIND_MECHANICAL_AUDIT_TRUST_BLOCKED',
      message: 'Mechanical audit disposition report must be an object with a findings array.',
    });
    return { valid: false, violations };
  }

  for (const item of report.findings) {
    const id = String(item?.findingId || 'unknown').trim();
    if (item?.blindlyFollowedMechanical === true) {
      violations.push({
        code: 'BLIND_MECHANICAL_AUDIT_TRUST_BLOCKED',
        message: `Finding '${id}' was blindly followed without code-logic and universality verification.`,
      });
    }
    if (!String(item?.codeAnchor || '').trim()) {
      violations.push({
        code: 'BLIND_MECHANICAL_AUDIT_TRUST_BLOCKED',
        message: `Finding '${id}' is missing codeAnchor pointing to inspected source logic.`,
      });
    }
    if (!String(item?.actualCodeLogicAnalysis || '').trim()) {
      violations.push({
        code: 'BLIND_MECHANICAL_AUDIT_TRUST_BLOCKED',
        message: `Finding '${id}' is missing actualCodeLogicAnalysis.`,
      });
    }
    if (!String(item?.generalityAssessment || '').trim()) {
      violations.push({
        code: 'BLIND_MECHANICAL_AUDIT_TRUST_BLOCKED',
        message: `Finding '${id}' is missing generalityAssessment (Axiom 84/85).`,
      });
    }
    const disposition = String(item?.disposition || '').trim();
    if (!VALID_MECHANICAL_DISPOSITIONS.has(disposition)) {
      violations.push({
        code: 'BLIND_MECHANICAL_AUDIT_TRUST_BLOCKED',
        message: `Finding '${id}' has invalid disposition '${disposition || 'empty'}'; expected TRUE_POSITIVE or FALSE_POSITIVE_STALE_MECHANICAL_RULE.`,
      });
    }
    if (disposition === 'FALSE_POSITIVE_STALE_MECHANICAL_RULE' && item?.sourceCodePatchedToAppease === true) {
      violations.push({
        code: 'STALE_MECHANICAL_RULE_BLIND_PATCH_BLOCKED',
        message: `Finding '${id}' is a stale mechanical false positive; patching source code to appease it is forbidden.`,
      });
    }
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

/**
 * Validates that pre-flight and pipeline diagnostic reports collect all detected
 * violations in one aggregated payload (`mode: 'AGGREGATED_ALL'`) instead of
 * aborting on the first error.
 */
export function validateAggregatedDiagnostics(report) {
  const violations = [];
  if (!report || typeof report !== 'object') {
    violations.push({
      code: 'SINGLE_ERROR_FAIL_FAST_DIAGNOSTIC_BLOCKED',
      message: 'Diagnostic report must be a structured object.',
    });
    return { valid: false, violations };
  }

  if (report.mode !== 'AGGREGATED_ALL') {
    violations.push({
      code: 'SINGLE_ERROR_FAIL_FAST_DIAGNOSTIC_BLOCKED',
      message: `Diagnostic mode='${report.mode || 'empty'}' must be 'AGGREGATED_ALL' so all errors are surfaced in one pass.`,
    });
  }

  const items = Array.isArray(report.items) ? report.items : [];
  if (items.length === 0 && Number(report.errorCount || 0) > 0) {
    violations.push({
      code: 'SINGLE_ERROR_FAIL_FAST_DIAGNOSTIC_BLOCKED',
      message: 'Non-zero errorCount requires structured items with code and location.',
    });
  }

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (!String(it?.code || '').trim() || !String(it?.location || '').trim()) {
      violations.push({
        code: 'SINGLE_ERROR_FAIL_FAST_DIAGNOSTIC_BLOCKED',
        message: `Diagnostic item[${i}] must include both code and location.`,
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
  const trailPath = path.join(repoRoot, '.harness', 'blind-audit-trail.json');

  if (!existsSync(trailPath)) {
    console.log('=== Automated L2 Blind Audit & Real-Artifact Witness Guard (AUTOMATED_L2_BLIND_AUDIT_GUARD_STANDARD) ===');
    console.log('[PASS] No active .harness/blind-audit-trail.json found (idle baseline).');
    process.exit(0);
  }

  let trail;
  try {
    trail = JSON.parse(readFileSync(trailPath, 'utf8'));
  } catch (err) {
    console.error(`[FAIL] INVALID_AUDIT_TRAIL_JSON: ${err.message}`);
    process.exit(1);
  }

  const res = validateBlindAuditTrail(trail);
  console.log('=== Automated L2 Blind Audit & Real-Artifact Witness Guard (AUTOMATED_L2_BLIND_AUDIT_GUARD_STANDARD) ===');
  if (!res.valid) {
    for (const v of res.violations) {
      console.error(`[FAIL] ${v.code}: ${v.message}`);
    }
    process.exit(1);
  }

  console.log(`[PASS] Blind audit trail verified (auditor=${trail.auditorId}, ${trail.witnesses.length} real-artifact witness(es), 0 violations).`);
  process.exit(0);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  runCli();
}
