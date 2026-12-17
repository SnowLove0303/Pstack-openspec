#!/usr/bin/env node
/**
 * Cross-Model Zero-Downgrade Enforcement & Physical Git Hook Guard (Axiom 102)
 *
 * Prevents external/custom models in Antigravity or other Harnesses from bypassing
 * Ps-openspec Gate 1 / Gate 2 or silently downgrading to unguarded vibe coding.
 *
 * Exports:
 *   - validateCrossModelEntryContract(geminiText, adapterText)
 *   - validateColdBootGateReceipt(receipt)
 *   - installGitPreCommitHook(targetDir)
 *   - verifyGitPreCommitHook(targetDir)
 */

import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const defaultRepoRoot = path.resolve(__dirname, '..');

export const PRE_COMMIT_MARKER = 'PS-OPENSPEC_PRE_COMMIT_GUARD';

/**
 * Validates that global entry and adapter explicitly bind ALL/EXTERNAL models
 * with a pre-edit cold-boot stop rule and zero-downgrade fallback policy.
 */
export function validateCrossModelEntryContract(geminiText, adapterText = '') {
  const violations = [];
  const entry = String(geminiText || '');
  const adapter = String(adapterText || '');

  if (!/ALL MODELS\s*\/\s*EXTERNAL MODELS MANDATORY/i.test(entry)) {
    violations.push({
      code: 'CROSS_MODEL_ENTRY_MARKER_MISSING_BLOCKED',
      file: 'GEMINI.md',
      message: 'GEMINI.md must declare [ALL MODELS / EXTERNAL MODELS MANDATORY] at entry.',
    });
  }

  if (!/edit_file|write_file/i.test(entry) || !/Gate\s*1|门禁\s*1/i.test(entry)) {
    violations.push({
      code: 'CROSS_MODEL_COLD_BOOT_LOCK_MISSING_BLOCKED',
      file: 'GEMINI.md',
      message: 'GEMINI.md must explicitly forbid edit_file/write_file before Gate 1/2 confirmation.',
    });
  }

  if (!/inherit/i.test(entry) && !/inherit/i.test(adapter)) {
    violations.push({
      code: 'EXTERNAL_MODEL_FALLBACK_POLICY_MISSING_BLOCKED',
      file: 'orbitstack-gemini/SKILL.md',
      message: 'Entry or adapter must specify explicit inherit/halt fallback when a model alias is unavailable.',
    });
  }

  if (adapter && !/EXTERNAL_MODEL_SILENT_DOWNGRADE_BLOCKED/.test(adapter)) {
    violations.push({
      code: 'EXTERNAL_MODEL_ZERO_DOWNGRADE_MISSING_BLOCKED',
      file: 'orbitstack-gemini/SKILL.md',
      message: 'orbitstack-gemini/SKILL.md must codify EXTERNAL_MODEL_SILENT_DOWNGRADE_BLOCKED.',
    });
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

/**
 * Validates an Agent's cold-boot gate receipt prior to code mutation.
 */
export function validateColdBootGateReceipt(receipt) {
  const violations = [];
  if (!receipt || typeof receipt !== 'object') {
    violations.push({
      code: 'CROSS_MODEL_COLD_BOOT_BYPASS_BLOCKED',
      message: 'Cold-boot gate receipt must be a structured object.',
    });
    return { valid: false, violations };
  }

  if (!String(receipt.modelName || '').trim()) {
    violations.push({
      code: 'CROSS_MODEL_COLD_BOOT_BYPASS_BLOCKED',
      message: 'Missing modelName in cold-boot gate receipt.',
    });
  }

  if (receipt.hasReadProjectAgentsMd !== true) {
    violations.push({
      code: 'CROSS_MODEL_COLD_BOOT_BYPASS_BLOCKED',
      message: 'Agent must verify/read project AGENTS.md before editing.',
    });
  }

  if (receipt.gate1Confirmed !== true || receipt.gate2Authorized !== true) {
    violations.push({
      code: 'CROSS_MODEL_COLD_BOOT_BYPASS_BLOCKED',
      message: 'Both gate1Confirmed and gate2Authorized must be true before source mutation.',
    });
  }

  if (receipt.silentDowngradeDetected === true) {
    violations.push({
      code: 'EXTERNAL_MODEL_SILENT_DOWNGRADE_BLOCKED',
      message: 'External model silently downgraded or skipped Ps-openspec workflow.',
    });
  }

  return {
    valid: violations.length === 0,
    violations,
  };
}

export function buildPreCommitHookScript() {
  return [
    '#!/usr/bin/env sh',
    `# ${PRE_COMMIT_MARKER}`,
    'set -e',
    '',
    'REPO_ROOT="$(git rev-parse --show-toplevel)"',
    'cd "$REPO_ROOT"',
    '',
    'resolve_script() {',
    '  if [ -f "$REPO_ROOT/scripts/$1" ]; then',
    '    echo "$REPO_ROOT/scripts/$1"',
    '  elif [ -f "$REPO_ROOT/.orbitstack/scripts/$1" ]; then',
    '    echo "$REPO_ROOT/.orbitstack/scripts/$1"',
    '  elif [ -f "$HOME/.gemini/ps-hub/scripts/$1" ]; then',
    '    echo "$HOME/.gemini/ps-hub/scripts/$1"',
    '  else',
    '    echo ""',
    '  fi',
    '}',
    '',
    'ANTI_HARDCODING="$(resolve_script check-anti-hardcoding.mjs)"',
    'if [ -n "$ANTI_HARDCODING" ]; then',
    '  node "$ANTI_HARDCODING" --git-diff',
    'fi',
    '',
    'DIFF_REG="$(resolve_script check-diff-regression-and-tampering.mjs)"',
    'if [ -n "$DIFF_REG" ]; then',
    '  node "$DIFF_REG"',
    'fi',
    '',
  ].join('\n');
}

/**
 * Installs an idempotent .git/hooks/pre-commit physical L2 guard in a Git repository.
 */
export function installGitPreCommitHook(targetDir) {
  const root = path.resolve(targetDir);
  const gitDir = path.join(root, '.git');
  if (!existsSync(gitDir)) {
    throw new Error(`GIT_REPO_NOT_FOUND: ${gitDir} does not exist.`);
  }
  const hooksDir = path.join(gitDir, 'hooks');
  mkdirSync(hooksDir, { recursive: true });
  const hookPath = path.join(hooksDir, 'pre-commit');
  const script = buildPreCommitHookScript();

  if (existsSync(hookPath)) {
    const current = readFileSync(hookPath, 'utf8');
    if (current === script) {
      return { updated: false, hookPath };
    }
    if (!current.includes(PRE_COMMIT_MARKER)) {
      const backupPath = `${hookPath}.bak-${Date.now()}`;
      writeFileSync(backupPath, current, 'utf8');
    }
  }

  writeFileSync(hookPath, script, 'utf8');
  try {
    chmodSync(hookPath, 0o755);
  } catch {
    // Windows chmod is best-effort
  }
  return { updated: true, hookPath };
}

export function verifyGitPreCommitHook(targetDir) {
  const hookPath = path.join(path.resolve(targetDir), '.git', 'hooks', 'pre-commit');
  if (!existsSync(hookPath)) {
    return {
      valid: false,
      violations: [{ code: 'PRE_COMMIT_HOOK_MISSING_BLOCKED', message: `Missing hook at ${hookPath}` }],
    };
  }
  const content = readFileSync(hookPath, 'utf8');
  if (!content.includes(PRE_COMMIT_MARKER)) {
    return {
      valid: false,
      violations: [{ code: 'PRE_COMMIT_HOOK_UNMANAGED_BLOCKED', message: `Hook lacks ${PRE_COMMIT_MARKER}` }],
    };
  }
  return { valid: true, violations: [] };
}

function runCli(argv = process.argv.slice(2)) {
  const installIdx = argv.indexOf('--install-hook');
  if (installIdx !== -1) {
    const targetDir = argv[installIdx + 1] || process.cwd();
    const res = installGitPreCommitHook(targetDir);
    console.log(`[PASS] ${res.updated ? 'Installed' : 'Verified up-to-date'} pre-commit hook: ${res.hookPath}`);
    process.exit(0);
  }

  const verifyIdx = argv.indexOf('--verify-hook');
  if (verifyIdx !== -1) {
    const targetDir = argv[verifyIdx + 1] || process.cwd();
    const res = verifyGitPreCommitHook(targetDir);
    if (!res.valid) {
      for (const v of res.violations) console.error(`[FAIL] ${v.code}: ${v.message}`);
      process.exit(1);
    }
    console.log(`[PASS] Verified physical pre-commit hook in ${path.resolve(targetDir)}`);
    process.exit(0);
  }

  console.log('=== Automated L2 Cross-Model Zero-Downgrade Guard (Axiom 102) ===');
  const geminiText = readFileSync(path.join(defaultRepoRoot, 'GEMINI.md'), 'utf8');
  const adapterText = readFileSync(path.join(defaultRepoRoot, 'orbitstack-gemini', 'SKILL.md'), 'utf8');
  const res = validateCrossModelEntryContract(geminiText, adapterText);
  if (!res.valid) {
    for (const v of res.violations) console.error(`[FAIL] ${v.code} (${v.file}): ${v.message}`);
    process.exit(1);
  }
  console.log('[PASS] Cross-model entry contract and zero-downgrade fallback verified with Exit Code 0.');
  process.exit(0);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  runCli();
}
