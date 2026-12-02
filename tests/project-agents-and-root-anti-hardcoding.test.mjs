import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const repoRoot = resolve(import.meta.dirname, '..');
const guardScript = join(repoRoot, 'scripts', 'check-anti-hardcoding.mjs');

describe('Axiom 95: Project AGENTS.md & Root Anti-Hardcoding CLI Enforcement', () => {
  it('exits with code 1 when project root has no AGENTS.md', () => {
    const tmpDir = mkdtempSync(join(tmpdir(), 'ps-no-agents-'));
    try {
      const res = spawnSync(process.execPath, [guardScript, '--check-project-agents', tmpDir], {
        encoding: 'utf8',
      });
      assert.equal(res.status, 1);
      assert.match(res.stderr, /PROJECT_AGENTS_MD_MISSING_BLOCKED/);
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('exits with code 1 when AGENTS.md lacks L0-L4 layering or anti-hardcoding rules', () => {
    const tmpDir = mkdtempSync(join(tmpdir(), 'ps-incomplete-agents-'));
    try {
      writeFileSync(join(tmpDir, 'AGENTS.md'), '# Project\nJust run npm test.\n', 'utf8');
      const res = spawnSync(process.execPath, [guardScript, '--check-project-agents', tmpDir], {
        encoding: 'utf8',
      });
      assert.equal(res.status, 1);
      assert.match(res.stderr, /PROJECT_AGENTS_MD_INCOMPLETE_BLOCKED/);
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('exits with code 0 on compliant ps-v3/AGENTS.md', () => {
    const res = spawnSync(process.execPath, [guardScript, '--check-project-agents', repoRoot], {
      encoding: 'utf8',
    });
    assert.equal(res.status, 0);
    assert.match(res.stdout, /PASS/);
  });
});
