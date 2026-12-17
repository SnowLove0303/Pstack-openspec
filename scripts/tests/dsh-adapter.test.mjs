import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');
const adapterPath = path.join(repoRoot, 'orbitstack-dsh', 'SKILL.md');

test('DSH adapter defines the native entry contract and required host mappings', () => {
  assert.ok(existsSync(adapterPath), 'orbitstack-dsh/SKILL.md must exist');
  const content = readFileSync(adapterPath, 'utf8');
  assert.match(content, /^name:\s*orbitstack-pstack-openspec$/m);
  assert.match(content, /# Ps-openspec v3\.00 — DeepSeek Harness Host Adapter/);
  assert.match(content, /DSH host mapping — mandatory/);
  assert.match(content, /~\/\.dsh\/ps-hub/);
  assert.match(content, /list_agents/);
  assert.match(content, /git diff/);
  assert.match(content, /openspec init --tools agents --no-animation/);
  assert.match(content, /Mandatory dual-gate workflow/);
  assert.match(content, /pure read-only Investigation/i);
  assert.match(content, /\/ps-gate1/);
  assert.match(content, /\/ps-verify/);
});

test('DSH project installer deploys the DSH adapter and OpenSpec agents skills', () => {
  const tempDir = mkdtempSync(path.join(tmpdir(), 'dsh-installer-test-'));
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
          '-Command', `& '${installScript}' -SkillLocation dsh -TargetDir '${tempDir}'`,
        ], { cwd: repoRoot, encoding: 'utf8' })
      : spawnSync('bash', [installScript, tempDir, '--skills', 'dsh'], {
          cwd: repoRoot,
          encoding: 'utf8',
        });
    assert.equal(
      result.status,
      0,
      `DSH installer failed: ${result.stderr || result.stdout || result.error?.message}`,
    );

    const installedAdapter = path.join(tempDir, '.dsh', 'skills', 'orbitstack-pstack-openspec', 'SKILL.md');
    assert.ok(existsSync(installedAdapter), 'DSH adapter must be installed under .dsh/skills');
    assert.match(readFileSync(installedAdapter, 'utf8'), /DeepSeek Harness Host Adapter/);

    assert.ok(
      existsSync(path.join(tempDir, '.agents', 'skills', 'openspec-propose', 'SKILL.md')),
      'OpenSpec agents skills must be installed under .agents/skills',
    );
    assert.ok(
      existsSync(path.join(tempDir, '.orbitstack', 'pstack-upstream', 'skills', 'poteto-mode', 'SKILL.md')),
      'project PStack mirror must be present',
    );

    const rulesPath = path.join(tempDir, 'AGENTS.md');
    assert.ok(existsSync(rulesPath), 'AGENTS.md must be created');
    const rules = readFileSync(rulesPath, 'utf8');
    assert.match(rules, /\.dsh\/skills\/orbitstack-pstack-openspec\/SKILL\.md/);
    assert.equal(existsSync(path.join(tempDir, '.gemini')), false, 'DSH-only install must not create .gemini');
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});
