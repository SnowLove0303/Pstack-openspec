import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const repoRoot = resolve(import.meta.dirname, '..');

describe('E2E Subprocess Exit Code 1 Falsification (Axiom 93 & 94)', () => {
  it('exits with code 1 when check-universal-portability CLI receives a thread-dir project path', () => {
    const res = spawnSync(
      process.execPath,
      [
        join(repoRoot, 'scripts', 'check-universal-portability.mjs'),
        '--check-paths',
        '.gemini/antigravity/brain/40fda7f7-a4ec-4d3a-bec5-37d96944ac3b/audit-report.md',
      ],
      { encoding: 'utf8' }
    );
    assert.equal(res.status, 1);
    assert.match(res.stderr, /THREAD_DIR_PROJECT_ARTIFACT_BLOCKED/);
  });

  it('exits with code 1 when check-universal-portability --scan-dir detects thread-dir path inside a project script', () => {
    const tmpDir = mkdtempSync(join(tmpdir(), 'ps-portability-e2e-'));
    try {
      writeFileSync(
        join(tmpDir, 'bad-script.mjs'),
        "export const out = '.gemini/antigravity/brain/40fda7f7-a4ec-4d3a-bec5-37d96944ac3b/report.md';\n",
        'utf8'
      );
      const res = spawnSync(
        process.execPath,
        [join(repoRoot, 'scripts', 'check-universal-portability.mjs'), '--scan-dir', tmpDir],
        { encoding: 'utf8' }
      );
      assert.equal(res.status, 1);
      assert.match(res.stderr, /THREAD_DIR_PROJECT_ARTIFACT_BLOCKED/);
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('exits with code 0 when check-universal-portability CLI receives clean project paths', () => {
    const res = spawnSync(
      process.execPath,
      [join(repoRoot, 'scripts', 'check-universal-portability.mjs'), '--check-paths', 'docs/audit.md,scripts/run.mjs'],
      { encoding: 'utf8' }
    );
    assert.equal(res.status, 0);
    assert.match(res.stdout, /PASS/);
  });

  it('exits with code 1 when check-maintenance-enforcement CLI inspects a paper-only prose proposal', () => {
    const tmpDir = mkdtempSync(join(tmpdir(), 'ps-maint-e2e-'));
    try {
      const proposalPath = join(tmpDir, 'proposal.md');
      writeFileSync(
        proposalPath,
        [
          '# Proposal: Paper Rule',
          '## Harness Enforcement Assessment (Axiom 93)',
          '- **Reachability**: `references/deep.md`',
          '- **Anti-Bypass**: prose-only',
          '- **Cross-Harness**: Antigravity only',
          '- **Falsifiable**: Manual check',
        ].join('\n'),
        'utf8'
      );
      const res = spawnSync(
        process.execPath,
        [join(repoRoot, 'scripts', 'check-maintenance-enforcement.mjs'), '--proposal', proposalPath],
        { encoding: 'utf8' }
      );
      assert.equal(res.status, 1);
      assert.match(res.stderr, /HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED/);
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('exits with code 0 when check-maintenance-enforcement CLI runs on repository proposals', () => {
    const res = spawnSync(process.execPath, [join(repoRoot, 'scripts', 'check-maintenance-enforcement.mjs')], {
      cwd: repoRoot,
      encoding: 'utf8',
    });
    assert.equal(res.status, 0);
    assert.match(res.stdout, /PASS/);
  });
});
