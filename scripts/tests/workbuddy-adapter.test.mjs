import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');
const adapterPath = path.join(repoRoot, 'orbitstack-workbuddy', 'SKILL.md');

test('WorkBuddy adapter defines the native entry contract and required host mappings', () => {
  assert.ok(existsSync(adapterPath), 'orbitstack-workbuddy/SKILL.md must exist');
  const content = readFileSync(adapterPath, 'utf8');
  assert.match(content, /^name:\s*orbitstack-pstack-openspec$/m);
  assert.match(content, /# Ps-openspec v3\.00 — WorkBuddy Host Adapter/);
  assert.match(content, /WorkBuddy host mapping — mandatory/);
  assert.match(content, /~\/\.workbuddy\/ps-hub/);
  assert.match(content, /~\/\.workbuddy\/rules\/ps-openspec-global\.md/);
  assert.match(content, /AskUserQuestion/);
  assert.match(content, /`Bash`/);
  assert.match(content, /git diff/);
  assert.match(content, /openspec init --tools codebuddy --no-animation/);
  assert.match(content, /Mandatory dual-gate workflow/);
  assert.match(content, /pure read-only Investigation/i);
  assert.match(content, /\/ps-gate1/);
  assert.match(content, /\/ps-verify/);
});

test('WorkBuddy project installer deploys the WorkBuddy adapter and OpenSpec codebuddy skills', () => {
  const tempDir = mkdtempSync(path.join(tmpdir(), 'workbuddy-installer-test-'));
  const isWin = process.platform === 'win32';
  const installScript = path.join(
    repoRoot,
    isWin ? 'scripts/install-to-harness.ps1' : 'scripts/install-to-harness.sh',
  );

  try {
    const result = isWin
      ? spawnSync('powershell.exe', [
          '-NoProfile',
          '-ExecutionPolicy', 'Bypass',
          '-Command', `& '${installScript}' -SkillLocation workbuddy -TargetDir '${tempDir}'`,
        ], { cwd: repoRoot, encoding: 'utf8' })
      : spawnSync('bash', [installScript, tempDir, '--skills', 'workbuddy'], {
          cwd: repoRoot,
          encoding: 'utf8',
        });
    assert.equal(
      result.status,
      0,
      `WorkBuddy installer failed: ${result.stderr || result.stdout || result.error?.message}`,
    );

    const installedAdapter = path.join(tempDir, '.workbuddy', 'skills', 'orbitstack-pstack-openspec', 'SKILL.md');
    assert.ok(existsSync(installedAdapter), 'WorkBuddy adapter must be installed under .workbuddy/skills');
    assert.match(readFileSync(installedAdapter, 'utf8'), /WorkBuddy Host Adapter/);

    assert.ok(
      existsSync(path.join(tempDir, '.codebuddy', 'skills', 'openspec-propose', 'SKILL.md')),
      'OpenSpec codebuddy skills must be installed under .codebuddy/skills',
    );
    assert.ok(
      existsSync(path.join(tempDir, '.orbitstack', 'pstack-upstream', 'skills', 'poteto-mode', 'SKILL.md')),
      'project PStack mirror must be present',
    );

    const rulesPath = path.join(tempDir, 'AGENTS.md');
    assert.ok(existsSync(rulesPath), 'AGENTS.md must be created');
    const rules = readFileSync(rulesPath, 'utf8');
    assert.match(rules, /\.workbuddy\/skills\/orbitstack-pstack-openspec\/SKILL\.md/);
    assert.equal(existsSync(path.join(tempDir, '.gemini')), false, 'WorkBuddy-only install must not create .gemini');
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});
