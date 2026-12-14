import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scanScriptSubstitutingCognition } from './check-problem-brainstorm.mjs';
import { getGitTestDiffs, scanTestDiffForTampering } from './check-diff-regression-and-tampering.mjs';

const SPECIAL_CASE_LITERAL_RE = /if\s*\([^)]*(?:===|!==|\.includes\()\s*['"](?:case[-_]|issue[-_]|ticket[-_]|sample[-_]|test[-_]?case[-_]|bug[-_])[^'"]+['"]/i;
const ELSE_IF_LITERAL_RE = /else\s+if\s*\(\s*(?!typeof\b)[^)]*===\s*['"][^'"]+['"]\s*\)/g;
const STATIC_STRING_ARRAY_RE = /\bconst\s+[A-Z0-9_]+\s*=\s*\[([\s\S]*?)\]/g;
const STATIC_STRING_MAP_RE = /\bconst\s+[A-Z0-9_]+\s*=\s*\{([\s\S]*?)\}/g;
const STRING_LITERAL_RE = /['"][^'"\r\n]{2,}['"]/g;
const KV_LITERAL_PAIR_RE = /['"][^'"\r\n]+['"]\s*:\s*['"][^'"\r\n]+['"]/g;
const FIXTURE_OR_SCHEMA_PATH_RE = /(?:^|[\\/])(?:tests?|fixtures?|schemas?|__tests__|mocks?)(?:[\\/]|$)/i;

/**
 * Scans generic module source code for instance-specific special-case overfitting
 * and accumulated literal branching that should be table-driven.
 */
export function scanCodeForSpecialCasing(sourceCode, filePath = 'module.mjs') {
  const violations = [];
  const code = String(sourceCode || '');

  if (SPECIAL_CASE_LITERAL_RE.test(code)) {
    violations.push({
      code: 'SPECIAL_CASE_OVERFITTING_BLOCKED',
      file: filePath,
      message: 'Instance-specific literal conditional branch detected in generic code path. Generalize via problem-class logic or external declarative tables.',
    });
  }

  const elseIfMatches = code.match(ELSE_IF_LITERAL_RE) || [];
  if (elseIfMatches.length >= 2) {
    violations.push({
      code: 'TABLE_DRIVEN_REFACTOR_REQUIRED',
      file: filePath,
      message: `Detected ${elseIfMatches.length + 1} chained literal special-case branches. Refactor to table-driven or parameterized dispatch.`,
    });
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

/**
 * Validates that a remediation record abstracts the issue into a general Problem Class,
 * sweeps analogous sibling sites, and tests at least 2 orthogonal variants.
 */
export function validateGeneralizationEvidence(record) {
  const violations = [];
  if (!record || typeof record !== 'object') {
    violations.push({
      code: 'PROBLEM_CLASS_ABSTRACTION_MISSING_BLOCKED',
      message: 'Generalization evidence must be an object.',
    });
    return { valid: false, violations };
  }

  if (!String(record.problemClass || '').trim() || !Array.isArray(record.analogousSitesChecked)) {
    violations.push({
      code: 'PROBLEM_CLASS_ABSTRACTION_MISSING_BLOCKED',
      message: 'Remediation must declare problemClass and analogousSitesChecked list (analogous pattern sweep).',
    });
  }

  const variants = Array.isArray(record.orthogonalVariants) ? record.orthogonalVariants : [];
  if (variants.length < 2) {
    violations.push({
      code: 'VARIANT_QUOTA_DEFICIT_BLOCKED',
      message: `Expected at least 2 orthogonal variant tests beyond original repro, got ${variants.length}.`,
    });
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

const CONTEXT_HACK_RATIONALE_RE = /(?:single-case\s+hack|task-specific\s+workaround|force-pass\s+current\s+task|临时绕过|强行通过当前|仅针对当前样本凑过)/i;

/**
 * Validates that every source/core-asset mutation (including Fast-Path) is backed by
 * a complete 4-dimension universality justification (Axiom 85).
 */
export function validateUniversalityJustification(proof) {
  const violations = [];
  if (!proof || typeof proof !== 'object') {
    violations.push({
      code: 'UNIVERSALITY_JUSTIFICATION_MISSING_BLOCKED',
      message: 'Universality justification must be a structured object.',
    });
    return { valid: false, violations };
  }

  if (proof.fastPathExempt === true || proof.allowsContextHack === true) {
    violations.push({
      code: 'CONTEXT_FITTING_HACK_BLOCKED',
      message: 'Fast-Path exemption or context-fitting hacks are forbidden for source mutations.',
    });
  }

  const requiredFields = [
    ['contextStrippingProof', 'context-stripping validity'],
    ['nonExternalizableRationale', 'non-externalizability rationale'],
    ['universalInvariant', 'universal invariant statement'],
  ];

  for (const [field, label] of requiredFields) {
    const val = String(proof[field] || '').trim();
    if (!val) {
      violations.push({
        code: 'UNIVERSALITY_JUSTIFICATION_MISSING_BLOCKED',
        message: `Missing required universality justification field '${field}' (${label}).`,
      });
    } else if (CONTEXT_HACK_RATIONALE_RE.test(val)) {
      violations.push({
        code: 'CONTEXT_FITTING_HACK_BLOCKED',
        message: `Field '${field}' indicates a context-fitting hack rather than a universal principle.`,
      });
    }
  }

  const variants = Array.isArray(proof.orthogonalVariants)
    ? proof.orthogonalVariants.map((v) => String(v || '').trim()).filter(Boolean)
    : [];
  if (variants.length < 2) {
    violations.push({
      code: 'VARIANT_QUOTA_DEFICIT_BLOCKED',
      message: `Expected at least 2 orthogonal verification variants beyond triggering context, got ${variants.length}.`,
    });
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

/**
 * Enforces hard-stop read-only lock on generic source code when a workflow
 * execution encounters an error (Axiom 90). Any generic source mutation during
 * workflow execution requires prior user-confirmed universal analysis.
 */
export function validateWorkflowErrorMutationGate(record) {
  const violations = [];
  if (!record || typeof record !== 'object') {
    violations.push({
      code: 'UNAUTHORIZED_WORKFLOW_SOURCE_PATCH_BLOCKED',
      message: 'Workflow error mutation gate record must be a structured object.',
    });
    return { valid: false, violations };
  }

  const mutatedFiles = Array.isArray(record.mutatedGenericSourceFiles)
    ? record.mutatedGenericSourceFiles.map((f) => String(f || '').trim()).filter(Boolean)
    : [];

  if (record.isWorkflowExecution === true && mutatedFiles.length > 0) {
    const summary = String(record.universalAnalysisSummary || '').trim();
    if (record.userConfirmedUniversalAnalysis !== true || !summary) {
      violations.push({
        code: 'UNAUTHORIZED_WORKFLOW_SOURCE_PATCH_BLOCKED',
        message: `Generic source files [${mutatedFiles.join(', ')}] cannot be modified during workflow execution without halting for user-confirmed universal analysis.`,
      });
    }
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

/**
 * Classifies whether a proposed modification is allowed in engine source code
 * based on Problem Class (A/B/C/D) and System Content Category.
 */
export function classifyMutationBoundary({
  problemClass,
  targetCategory,
  userApprovedEmbedding = false,
} = {}) {
  const cls = String(problemClass || '').toUpperCase();
  const cat = String(targetCategory || '').toLowerCase();

  if (cat === 'user_data' && !userApprovedEmbedding) {
    return {
      allowed: false,
      zone: 'red',
      code: 'UNAPPROVED_USER_DATA_EMBEDDING_BLOCKED',
      reason: 'User/instance data must not be embedded in source code without explicit user approval.',
    };
  }
  if (cat === 'protocol_invariant') {
    return {
      allowed: true,
      zone: 'green',
      code: 'PROTOCOL_INVARIANT_WHITELISTED',
      reason: 'Protocol and standard invariants are whitelisted in source code.',
    };
  }
  if ((cls === 'A' || cls === 'B') && (cat === 'pluggable_schema' || cat === 'sample_fixture')) {
    return {
      allowed: true,
      zone: 'green',
      code: 'EXTERNAL_SCHEMA_OR_FIXTURE_ALLOWED',
      reason: 'Class A/B variations belong in external pluggable schemas or isolated sample fixtures.',
    };
  }
  if (cls === 'A' && cat === 'engine_primitive') {
    return {
      allowed: false,
      zone: 'red',
      code: 'INSTANCE_DATA_IN_ENGINE_BLOCKED',
      reason: 'Class A instance/template-specific issues must not modify generic engine source.',
    };
  }
  if (cls === 'B' && cat === 'engine_primitive') {
    return {
      allowed: false,
      zone: 'red',
      code: 'POLICY_IN_ENGINE_BLOCKED',
      reason: 'Class B policy/mapping differences must be injected via pluggable Schema, not engine source.',
    };
  }
  if (cls === 'C' && cat === 'engine_primitive') {
    return {
      allowed: false,
      zone: 'red',
      code: 'ACL_BYPASS_TO_ENGINE_BLOCKED',
      reason: 'Class C boundary noise must be normalized in the ACL layer, not core engine source.',
    };
  }
  if (cls === 'C' && cat === 'acl') {
    return {
      allowed: true,
      zone: 'yellow',
      code: 'ACL_BOUNDARY_ADAPTATION_ALLOWED',
      reason: 'Class C heterogeneous input normalization is permitted within the boundary ACL layer.',
    };
  }
  if (cls === 'D' && cat === 'engine_primitive') {
    return {
      allowed: true,
      zone: 'green',
      code: 'UNIVERSAL_PRIMITIVE_EVOLUTION_ALLOWED',
      reason: 'Class D generic primitive gaps may update engine source with zero-scenario-wording and cross-scenario invariance.',
    };
  }

  return {
    allowed: false,
    zone: 'red',
    code: 'UNCLASSIFIED_MUTATION_BLOCKED',
    reason: `Unrecognized or mismatched boundary combination: class=${cls || 'unknown'}, category=${cat || 'unknown'}.`,
  };
}

/**
 * Scans non-fixture source files for large embedded static literal lists or
 * key-value mapping tables that should be externalized into a pluggable Schema.
 */
export function scanForStaticDataEmbedding(
  sourceCode,
  filePath = 'module.mjs',
  { threshold = 8 } = {}
) {
  const violations = [];
  const code = String(sourceCode || '');

  if (
    FIXTURE_OR_SCHEMA_PATH_RE.test(filePath) ||
    code.includes('@PROTOCOL_INVARIANT_ALLOWLIST')
  ) {
    return { valid: true, violations };
  }

  for (const match of code.matchAll(STATIC_STRING_ARRAY_RE)) {
    const items = match[1].match(STRING_LITERAL_RE) || [];
    if (items.length >= threshold) {
      violations.push({
        code: 'STATIC_DATA_EMBEDDING_DETECTED',
        file: filePath,
        message: `Detected static string array with ${items.length} literals (>= ${threshold}). Externalize instance lists into a pluggable Schema or mark protocol invariants.`,
      });
    }
  }

  for (const match of code.matchAll(STATIC_STRING_MAP_RE)) {
    const pairs = match[1].match(KV_LITERAL_PAIR_RE) || [];
    if (pairs.length >= threshold) {
      violations.push({
        code: 'STATIC_DATA_EMBEDDING_DETECTED',
        file: filePath,
        message: `Detected static string mapping table with ${pairs.length} entries (>= ${threshold}). Externalize mappings into a pluggable Schema.`,
      });
    }
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

const AUDITABLE_EXT_RE = /\.(?:mjs|cjs|js|ts|tsx|py)$/i;
const IMPLICIT_INPUT_MUTATION_RE = /\b(?!this\b)[a-zA-Z_$][a-zA-Z0-9_$]*\._(?:temp|tmp|flag|cached|internal|dirty|meta|raw)[a-zA-Z0-9_$]*\s*=/;
const L2_CORE_PATH_RE = /(?:^|[\\/])(?:core|engine|domain|primitives)(?:[\\/]|$)/i;
const DB_IMPORT_RE = /\b(?:import|require)\b[^\r\n;]*(?:sqlite3|better-sqlite3|pg|mysql2|mongoose|prisma|typeorm|sequelize|[-_]db\.(?:js|mjs|ts)|database\.(?:js|mjs|ts))/i;
const EXPORTED_FN_RE = /^\s*export\s+(?:async\s+)?function\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/gm;
const EXPORTED_FN_WHITELIST = new Set(['runCli', 'main', 'init', 'register', 'setup', 'teardown']);

/**
 * Detects implicit private property mutation on input parameters (IMPLICIT_INPUT_MUTATION_BLOCKED).
 */
export function scanImplicitInputMutation(sourceCode, filePath = 'module.mjs') {
  const violations = [];
  const lines = String(sourceCode || '').split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*')) continue;
    if (IMPLICIT_INPUT_MUTATION_RE.test(lines[i])) {
      violations.push({
        code: 'IMPLICIT_INPUT_MUTATION_BLOCKED',
        file: filePath,
        message: `Line ${i + 1}: Implicit private property mutation on input object detected (${trimmed}). Pass explicit return/context structures instead.`,
      });
    }
  }
  return { valid: violations.length === 0, violations };
}

/**
 * Detects direct DB/ORM imports inside L2 core/engine/domain modules (DEPENDENCY_INVERSION_VIOLATION_BLOCKED).
 */
export function scanLayerDependencyInversion(sourceCode, filePath = 'module.mjs') {
  const violations = [];
  if (!L2_CORE_PATH_RE.test(String(filePath || ''))) {
    return { valid: true, violations };
  }
  const lines = String(sourceCode || '').split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*')) continue;
    if (DB_IMPORT_RE.test(lines[i])) {
      violations.push({
        code: 'DEPENDENCY_INVERSION_VIOLATION_BLOCKED',
        file: filePath,
        message: `Line ${i + 1}: Direct DB/ORM import inside L2 core module (${trimmed}). Inject storage interfaces via IoC instead.`,
      });
    }
  }
  return { valid: violations.length === 0, violations };
}

/**
 * Detects cross-module exported function cloning across source files (SSOT_DUPLICATION_BLOCKED).
 *
 * @param {Array<{ filePath: string, sourceCode: string }>} fileEntries
 */
export function scanExportedFunctionCloning(fileEntries = []) {
  const seen = new Map();
  const violations = [];
  for (const entry of fileEntries) {
    const filePath = String(entry?.filePath || '');
    const code = String(entry?.sourceCode || '');
    for (const match of code.matchAll(EXPORTED_FN_RE)) {
      const fnName = match[1];
      if (EXPORTED_FN_WHITELIST.has(fnName)) continue;
      if (!seen.has(fnName)) {
        seen.set(fnName, [filePath]);
      } else {
        const list = seen.get(fnName);
        if (!list.includes(filePath)) list.push(filePath);
      }
    }
  }
  for (const [fnName, files] of seen.entries()) {
    if (files.length >= 2) {
      violations.push({
        code: 'SSOT_DUPLICATION_BLOCKED',
        file: files.join(', '),
        message: `Exported function '${fnName}' is duplicated across ${files.length} modules (${files.join(', ')}). Consolidate into a single SSOT API.`,
      });
    }
  }
  return { valid: violations.length === 0, violations };
}

/**
 * Audits a concrete list of changed/target files for both special-case overfitting
 * and static user/instance data embedding in generic source layers.
 */
export function auditFilesForHardcoding(filePaths, repoRoot = process.cwd()) {
  const allViolations = [];
  let scanned = 0;

  for (const relOrAbs of filePaths || []) {
    const relPath = path.isAbsolute(relOrAbs)
      ? path.relative(repoRoot, relOrAbs)
      : relOrAbs;
    const normalized = relPath.replace(/\\/g, '/');
    if (
      !AUDITABLE_EXT_RE.test(normalized) ||
      FIXTURE_OR_SCHEMA_PATH_RE.test(normalized) ||
      normalized.endsWith('check-anti-hardcoding.mjs')
    ) {
      continue;
    }
    const fullPath = path.resolve(repoRoot, relPath);
    if (!existsSync(fullPath)) continue;

    scanned++;
    const content = readFileSync(fullPath, 'utf8');
    const specialRes = scanCodeForSpecialCasing(content, normalized);
    const staticRes = scanForStaticDataEmbedding(content, normalized);
    const mutRes = scanImplicitInputMutation(content, normalized);
    const iocRes = scanLayerDependencyInversion(content, normalized);
    const ptrRes = scanPolicyPointerCoupling(content, normalized);
    const fbRes = scanSilentNumericFallbackDefaults(content, normalized);
    const cogRes = scanScriptSubstitutingCognition(content, normalized);
    allViolations.push(
      ...specialRes.violations,
      ...staticRes.violations,
      ...mutRes.violations,
      ...iocRes.violations,
      ...ptrRes.violations,
      ...fbRes.violations,
      ...cogRes.violations
    );
  }

  return {
    valid: allViolations.length === 0,
    scanned,
    violations: allViolations,
  };
}

function getGitChangedFiles(repoRoot) {
  try {
    const out = execSync('git status --porcelain', {
      cwd: repoRoot,
      encoding: 'utf8',
    });
    return out
      .split(/\r?\n/)
      .filter((line) => line.length > 3)
      .map((line) => line.slice(3).trim().replace(/^"|"$/g, '').split(' -> ').pop());
  } catch {
    return [];
  }
}

/**
 * Validates that a project root contains `AGENTS.md` (flagging split `Agent.md`)
 * and explicitly encodes L0–L4 layering, Class A–D boundaries, and anti-hardcoding rules (Axiom 95).
 */
export function validateProjectAgentsMd(projectRoot = process.cwd()) {
  const violations = [];
  const agentsPath = path.join(projectRoot, 'AGENTS.md');
  const singularPath = path.join(projectRoot, 'Agent.md');

  if (!existsSync(agentsPath)) {
    violations.push({
      code: 'PROJECT_AGENTS_MD_MISSING_BLOCKED',
      file: singularPath && existsSync(singularPath) ? 'Agent.md' : 'AGENTS.md',
      message: existsSync(singularPath)
        ? 'Found singular Agent.md without Antigravity-native AGENTS.md. Consolidate into AGENTS.md with L0-L4 layering and anti-hardcoding rules.'
        : 'Missing project-root AGENTS.md. Create AGENTS.md encoding L0-L4 layering, Class A-D boundaries, and anti-hardcoding rules.',
    });
    return { valid: false, violations };
  }

  const content = readFileSync(agentsPath, 'utf8');
  const hasLayering = /L0[\s\S]{0,80}L2[\s\S]{0,80}L3/i.test(content) || /L0[–-]L4/i.test(content);
  const hasClassBoundary = /Class\s*A[–-]D/i.test(content) || (/Class\s*A/i.test(content) && /Class\s*D/i.test(content));
  const hasAntiHardcoding = /(?:anti-?hardcoding|防硬编码|zero\s+business|严禁业务字面量)/i.test(content);

  if (!hasLayering || !hasClassBoundary || !hasAntiHardcoding) {
    violations.push({
      code: 'PROJECT_AGENTS_MD_INCOMPLETE_BLOCKED',
      file: 'AGENTS.md',
      message: `Project AGENTS.md is missing required invariants (hasLayering=${hasLayering}, hasClassBoundary=${hasClassBoundary}, hasAntiHardcoding=${hasAntiHardcoding}).`,
    });
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

const POLICY_POINTER_RE = /\bif\s*\([^)]*(?:policy|l1Policy|l1Rules|userPolicy)\??\.[a-zA-Z0-9_]*(?:Rule|Fix|Hack|Special|Override|Patch)[a-zA-Z0-9_]*/i;
const SILENT_NUMERIC_FALLBACK_RE = /\b(?:indent|hanging|spacing|margin|padding|rowHeight|height|width|fontSize|sz|dxa|pt|px|tier[A-Z]\w*|threshold|limit)\w*\s*(?:\|\||\?\?)\s*(?!0\b)[1-9]\d*(?:\.\d+)?\b/;

/**
 * Scans L2 modules for explicit conditional pointers to named L1 business rules
 * (e.g. `if (policy.section2FixRule)`), which cause L2-to-L1 coupling explosions.
 */
export function scanPolicyPointerCoupling(sourceCode, filePath = 'module.mjs') {
  const violations = [];
  const lines = String(sourceCode || '').split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (POLICY_POINTER_RE.test(line)) {
      violations.push({
        code: 'L2_TO_L1_POLICY_POINTER_BLOCKED',
        file: filePath,
        line: i + 1,
        message: `Line ${i + 1} branches on an explicit L1 named policy pointer. Consume L1 policies via a generic rule interpreter or operator table.`,
      });
    }
  }
  return {
    valid: violations.length === 0,
    violations,
  };
}

/**
 * Scans L2 modules for silent magic-number fallback defaults on layout, topology,
 * or contract parameters (e.g. `indentDxa || 500`, `rowHeight ?? 420`).
 */
export function scanSilentNumericFallbackDefaults(sourceCode, filePath = 'module.mjs') {
  const violations = [];
  const lines = String(sourceCode || '').split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*\/\//.test(line)) continue;
    if (SILENT_NUMERIC_FALLBACK_RE.test(line)) {
      violations.push({
        code: 'SILENT_FALLBACK_DEFAULT_BLOCKED',
        file: filePath,
        line: i + 1,
        message: `Line ${i + 1} uses a silent magic-number fallback default. Fail-Closed explicitly or read from a single source of truth.`,
      });
    }
  }
  return {
    valid: violations.length === 0,
    violations,
  };
}

function collectSourceFilesRecursively(dir, repoRoot, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (['node_modules', '.git', 'dist', 'build'].includes(entry.name)) continue;
      collectSourceFilesRecursively(path.join(dir, entry.name), repoRoot, acc);
    } else if (entry.isFile()) {
      const fullPath = path.join(dir, entry.name);
      const rel = path.relative(repoRoot, fullPath).replace(/\\/g, '/');
      if (
        AUDITABLE_EXT_RE.test(rel) &&
        !FIXTURE_OR_SCHEMA_PATH_RE.test(rel) &&
        !rel.endsWith('check-anti-hardcoding.mjs')
      ) {
        acc.push({ fullPath, rel });
      }
    }
  }
  return acc;
}

function runCli() {
  const repoRoot = process.cwd();
  const checkCcIdx = process.argv.indexOf('--check-cohesion-coupling');
  if (checkCcIdx !== -1) {
    const nextArg = process.argv[checkCcIdx + 1];
    const targetRoot = nextArg && !nextArg.startsWith('--') ? path.resolve(nextArg) : path.join(repoRoot, 'scripts');
    const files = collectSourceFilesRecursively(targetRoot, targetRoot);
    const fileEntries = [];
    const violations = [];
    for (const f of files) {
      const sourceCode = readFileSync(f.fullPath, 'utf8');
      fileEntries.push({ filePath: f.rel, sourceCode });
      violations.push(
        ...scanImplicitInputMutation(sourceCode, f.rel).violations,
        ...scanLayerDependencyInversion(sourceCode, f.rel).violations,
        ...scanPolicyPointerCoupling(sourceCode, f.rel).violations,
        ...scanSilentNumericFallbackDefaults(sourceCode, f.rel).violations
      );
    }
    violations.push(...scanExportedFunctionCloning(fileEntries).violations);
    console.log('=== Automated L2 High-Cohesion & Low-Coupling Guard (Axiom 97) ===');
    if (violations.length > 0) {
      for (const v of violations) {
        console.error(`[FAIL] ${v.code} (${v.file}): ${v.message}`);
      }
      process.exit(1);
    }
    console.log(`[PASS] Verified ${files.length} source file(s) for SSOT, IoC, and input-mutation purity.`);
    process.exit(0);
  }

  const checkAgentsIdx = process.argv.indexOf('--check-project-agents');
  if (checkAgentsIdx !== -1) {
    const nextArg = process.argv[checkAgentsIdx + 1];
    const targetRoot = nextArg && !nextArg.startsWith('--') ? path.resolve(nextArg) : repoRoot;
    const res = validateProjectAgentsMd(targetRoot);
    console.log('=== Automated L2 Project AGENTS.md & Anti-Hardcoding Guard (Axiom 95) ===');
    if (!res.valid) {
      for (const v of res.violations) {
        console.error(`[FAIL] ${v.code} (${v.file}): ${v.message}`);
      }
      process.exit(1);
    }
    console.log(`[PASS] Verified project AGENTS.md layering and anti-hardcoding invariants at ${targetRoot}.`);
    process.exit(0);
  }

  const useGitDiff = process.argv.includes('--git-diff');

  console.log('=== Automated L2 Anti-Hardcoding & Generalization Guard (AUTOMATED_L2_ANTI_HARDCODING_GUARD_STANDARD) ===');

  if (useGitDiff) {
    const changedFiles = getGitChangedFiles(repoRoot);
    const res = auditFilesForHardcoding(changedFiles, repoRoot);
    const testDiffs = getGitTestDiffs(repoRoot);
    for (const { file, diffText } of testDiffs) {
      res.violations.push(...scanTestDiffForTampering(diffText, file).violations);
    }
    res.valid = res.violations.length === 0;
    if (!res.valid) {
      for (const v of res.violations) {
        console.error(`[FAIL] ${v.code} (${v.file}): ${v.message}`);
      }
      process.exit(1);
    }
    console.log(`[PASS] Audited ${res.scanned} changed source file(s) from git working tree, 0 hardcoding/embedding violations detected.`);
    process.exit(0);
  }

  const targetIdx = process.argv.indexOf('--target');
  const targetRel =
    targetIdx !== -1 && process.argv[targetIdx + 1]
      ? process.argv[targetIdx + 1]
      : 'scripts';
  const scriptsDir = path.resolve(repoRoot, targetRel);
  const allViolations = [];
  let scanned = 0;

  if (existsSync(scriptsDir)) {
    for (const entry of readdirSync(scriptsDir, { withFileTypes: true })) {
      if (entry.isFile() && entry.name.endsWith('.mjs') && entry.name !== 'check-anti-hardcoding.mjs') {
        scanned++;
        const fullPath = path.join(scriptsDir, entry.name);
        const res = scanCodeForSpecialCasing(readFileSync(fullPath, 'utf8'), path.join('scripts', entry.name));
        allViolations.push(...res.violations);
      }
    }
  }

  if (allViolations.length > 0) {
    for (const v of allViolations) {
      console.error(`[FAIL] ${v.code} (${v.file}): ${v.message}`);
    }
    process.exit(1);
  }

  console.log(`[PASS] Scanned ${scanned} script module(s), 0 special-case overfitting violations detected.`);
  process.exit(0);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  runCli();
}
