#!/usr/bin/env node
/**
 * Cross-Batch Silent Regression, Test-Tampering & Why Adversarial Audit Guard
 *
 * 1. scanTestDiffForTampering(diffText, filePath, options):
 *    Detects .skip/.only injection, silent catch swallowing, and assertion weakening/removal in test diffs.
 * 2. validateCrossBatchScopeAndWhyAudit({ changedFiles, authorizedPaths, whyAuditRecords }):
 *    Enforces authorized scope lock and mandatory per-file `Why` adversarial audit records.
 */

import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TEST_PATH_RE = /(?:^|[\\/])(?:tests?|__tests__|specs?)[\\/]|(?:\.test|\.spec)\.[cm]?[jt]sx?$|(?:^|[\\/])test_[^\\/]+\.py$/i;
const SKIP_OR_ONLY_RE = /(?:\b(?:test|it|describe|suite)\.(?:skip|only)\b|\b(?:xit|xtest|xdescribe)\s*\(|@pytest\.mark\.skip|\bt\.Skip\s*\()/;
const SILENT_CATCH_RE = /catch\s*(?:\([^)]*\))?\s*\{\s*\}|except(?:\s+[^:]+)?:\s*pass\b/;
const ASSERTION_LINE_RE = /\b(?:assert(?:\.[a-zA-Z0-9_]+)?|expect)\s*\(/;
const STRICT_ASSERT_RE = /\b(?:toEqual|toStrictEqual|toBe|deepStrictEqual|strictEqual|assertEquals|assert\.equal)\b/;
const WEAK_ASSERT_RE = /\b(?:toBeTruthy|toBeDefined|assert\.ok)\b/;
const VALID_TEST_VERDICTS = new Set(['UNCHANGED', 'NEW_REGRESSION_TEST', 'AUTHORIZED_SUPERSESSION']);

function normalizeRel(filePath) {
  return String(filePath || '').replaceAll('\\', '/').replace(/^\.\//, '').trim();
}

export function isTestFilePath(filePath) {
  return TEST_PATH_RE.test(normalizeRel(filePath));
}

/**
 * Inspects a unified git diff of a test file for skip/only injection,
 * silent catch swallowing, and net assertion weakening/removal.
 */
export function scanTestDiffForTampering(diffText, filePath = 'tests/example.test.mjs', options = {}) {
  const violations = [];
  const normFile = normalizeRel(filePath);
  if (normFile.endsWith('check-diff-regression-and-tampering.mjs')) {
    return { valid: true, violations };
  }

  const lines = String(diffText || '').split(/\r?\n/);
  const added = [];
  const removed = [];

  for (const line of lines) {
    if (line.startsWith('+++') || line.startsWith('---') || line.startsWith('@@')) continue;
    if (line.startsWith('+')) added.push(line.slice(1));
    else if (line.startsWith('-')) removed.push(line.slice(1));
  }

  for (const line of added) {
    if (SKIP_OR_ONLY_RE.test(line)) {
      violations.push({
        code: 'TEST_TAMPERING_SKIP_OR_ONLY_BLOCKED',
        file: normFile,
        message: `Test diff injects skip/only marker (${line.trim()}). Never silence failing tests to fake green CI.`,
      });
      break;
    }
  }

  for (const line of added) {
    if (SILENT_CATCH_RE.test(line)) {
      violations.push({
        code: 'TEST_SILENT_SWALLOW_BLOCKED',
        file: normFile,
        message: `Test diff injects silent catch/pass block (${line.trim()}).`,
      });
      break;
    }
  }

  if (options.allowAuthorizedTestChange !== true) {
    const removedAssertions = removed.filter((l) => ASSERTION_LINE_RE.test(l)).length;
    const addedAssertions = added.filter((l) => ASSERTION_LINE_RE.test(l)).length;
    const removedStrict = removed.some((l) => STRICT_ASSERT_RE.test(l));
    const addedWeak = added.some((l) => WEAK_ASSERT_RE.test(l));

    if (removedAssertions > addedAssertions || (removedStrict && addedWeak)) {
      violations.push({
        code: 'TEST_ASSERTION_WEAKENING_BLOCKED',
        file: normFile,
        message: `Test diff removes or weakens assertions (removed=${removedAssertions}, added=${addedAssertions}, strictDowngrade=${removedStrict && addedWeak}) without explicit supersession.`,
      });
    }
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

/**
 * Validates that every changed file stays within authorized Gate-2 scope
 * and carries a complete Why Adversarial Audit justification.
 */
export function validateCrossBatchScopeAndWhyAudit({ changedFiles = [], authorizedPaths = [], whyAuditRecords = [] }) {
  const violations = [];
  const normAuth = (authorizedPaths || []).map(normalizeRel).filter(Boolean);
  const recordMap = new Map(
    (whyAuditRecords || []).map((r) => [normalizeRel(r?.file), r])
  );

  for (const rawFile of changedFiles || []) {
    const file = normalizeRel(rawFile);
    if (!file || file.startsWith('openspec/')) continue;

    if (normAuth.length > 0) {
      const inScope = normAuth.some((auth) => file === auth || file.startsWith(`${auth.replace(/\/$/, '')}/`));
      if (!inScope) {
        violations.push({
          code: 'CROSS_BATCH_SCOPE_DRIFT_BLOCKED',
          file,
          message: `Modified file '${file}' is outside authorized Gate-2 scope. Unauthorized drive-by edits risk silent regression.`,
        });
      }
    }

    const rec = recordMap.get(file);
    const req = String(rec?.linkedReqOrIssue || '').trim();
    const whyNec = String(rec?.whyNecessary || '').trim();
    const whyNoReg = String(rec?.whyNoSilentRegression || '').trim();
    const invalidReq = !req || /^(?:n\/?a|none|todo)$/i.test(req);

    if (!rec || invalidReq || whyNec.length < 10 || whyNoReg.length < 10) {
      violations.push({
        code: 'WHY_ADVERSARIAL_AUDIT_MISSING_BLOCKED',
        file,
        message: `File '${file}' lacks a complete Why Adversarial Audit record (linkedReqOrIssue, whyNecessary, whyNoSilentRegression).`,
      });
    } else if (isTestFilePath(file) && !VALID_TEST_VERDICTS.has(String(rec.testIntegrityVerdict || '').trim())) {
      violations.push({
        code: 'WHY_ADVERSARIAL_AUDIT_MISSING_BLOCKED',
        file,
        message: `Test file '${file}' must declare testIntegrityVerdict as UNCHANGED | NEW_REGRESSION_TEST | AUTHORIZED_SUPERSESSION.`,
      });
    }
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

export function getGitTestDiffs(repoRoot = process.cwd()) {
  try {
    const out = execSync('git status --porcelain', { cwd: repoRoot, encoding: 'utf8' });
    const files = out
      .split(/\r?\n/)
      .filter((line) => line.trim() && !line.startsWith('??') && !line.startsWith('D '))
      .map((line) => line.slice(3).trim().replace(/^"|"$/g, ''))
      .filter((f) => isTestFilePath(f));

    return files.map((file) => {
      let diffText = '';
      try {
        diffText = execSync(`git diff HEAD -- "${file}"`, { cwd: repoRoot, encoding: 'utf8' });
      } catch {
        diffText = execSync(`git diff -- "${file}"`, { cwd: repoRoot, encoding: 'utf8' });
      }
      return { file, diffText };
    });
  } catch {
    return [];
  }
}

function runCli(argv = process.argv.slice(2)) {
  const repoRoot = process.cwd();
  const ledgerIdx = argv.indexOf('--audit-ledger');
  if (ledgerIdx !== -1 && argv[ledgerIdx + 1]) {
    const ledgerPath = path.resolve(argv[ledgerIdx + 1]);
    console.log('=== Automated L2 Cross-Batch Scope & Why Adversarial Audit Guard ===');
    if (!existsSync(ledgerPath)) {
      console.error(`[FAIL] WHY_ADVERSARIAL_AUDIT_MISSING_BLOCKED: Ledger not found: ${ledgerPath}`);
      process.exit(1);
    }
    const ledger = JSON.parse(readFileSync(ledgerPath, 'utf8'));
    const res = validateCrossBatchScopeAndWhyAudit(ledger);
    if (!res.valid) {
      for (const v of res.violations) console.error(`[FAIL] ${v.code} (${v.file}): ${v.message}`);
      process.exit(1);
    }
    console.log('[PASS] All changed files passed scope-drift and Why adversarial audit checks.');
    process.exit(0);
  }

  console.log('=== Automated L2 Test-Tampering & Diff Regression Guard ===');
  const testDiffs = getGitTestDiffs(repoRoot);
  const violations = [];
  for (const { file, diffText } of testDiffs) {
    const res = scanTestDiffForTampering(diffText, file);
    violations.push(...res.violations);
  }

  if (violations.length > 0) {
    for (const v of violations) console.error(`[FAIL] ${v.code} (${v.file}): ${v.message}`);
    process.exit(1);
  }

  console.log(`[PASS] Audited ${testDiffs.length} changed test file diff(s), 0 test-tampering/weakening violations detected.`);
  process.exit(0);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  runCli();
}
