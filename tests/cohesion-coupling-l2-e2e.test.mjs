import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const repoRoot = resolve(import.meta.dirname, '..');
const guardScript = join(repoRoot, 'scripts', 'check-anti-hardcoding.mjs');

describe('Axiom 97: L2 High-Cohesion & Low-Coupling Subprocess Exit Code 1 Enforcement', () => {
  it('exits with code 1 on implicit input mutation (item._tempFlag = true)', () => {
    const tmpDir = mkdtempSync(join(tmpdir(), 'ps-cc-mut-'));
    try {
      writeFileSync(
        join(tmpDir, 'mutator.mjs'),
        'export function tag(item) {\n  item._tempFlag = true;\n  return item;\n}\n',
        'utf8'
      );
      const res = spawnSync(process.execPath, [guardScript, '--check-cohesion-coupling', tmpDir], {
        encoding: 'utf8',
      });
      assert.equal(res.status, 1);
      assert.match(res.stderr, /IMPLICIT_INPUT_MUTATION_BLOCKED/);
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('exits with code 1 on cross-module exported function cloning (SSOT_DUPLICATION_BLOCKED)', () => {
    const tmpDir = mkdtempSync(join(tmpdir(), 'ps-cc-ssot-'));
    try {
      writeFileSync(join(tmpDir, 'modA.mjs'), 'export function normalizeRecord(r) { return r; }\n', 'utf8');
      writeFileSync(join(tmpDir, 'modB.mjs'), 'export function normalizeRecord(r) { return r; }\n', 'utf8');
      const res = spawnSync(process.execPath, [guardScript, '--check-cohesion-coupling', tmpDir], {
        encoding: 'utf8',
      });
      assert.equal(res.status, 1);
      assert.match(res.stderr, /SSOT_DUPLICATION_BLOCKED/);
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('exits with code 1 on direct DB import inside L2 core/ module (DEPENDENCY_INVERSION_VIOLATION_BLOCKED)', () => {
    const tmpDir = mkdtempSync(join(tmpdir(), 'ps-cc-ioc-'));
    try {
      mkdirSync(join(tmpDir, 'core'), { recursive: true });
      writeFileSync(
        join(tmpDir, 'core', 'engine.mjs'),
        "import { getPolicy } from './user-config-db.js';\nexport function run() { return getPolicy(); }\n",
        'utf8'
      );
      const res = spawnSync(process.execPath, [guardScript, '--check-cohesion-coupling', tmpDir], {
        encoding: 'utf8',
      });
      assert.equal(res.status, 1);
      assert.match(res.stderr, /DEPENDENCY_INVERSION_VIOLATION_BLOCKED/);
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('exits with code 0 on clean IoC + SSOT modules and on ps-v3 scripts/', () => {
    const tmpDir = mkdtempSync(join(tmpdir(), 'ps-cc-clean-'));
    try {
      mkdirSync(join(tmpDir, 'core'), { recursive: true });
      writeFileSync(
        join(tmpDir, 'core', 'engine.mjs'),
        'export function compute(policy, input) { return { ...input, applied: policy.mode }; }\n',
        'utf8'
      );
      const cleanRes = spawnSync(process.execPath, [guardScript, '--check-cohesion-coupling', tmpDir], {
        encoding: 'utf8',
      });
      assert.equal(cleanRes.status, 0);
      assert.match(cleanRes.stdout, /PASS/);
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }

    const repoRes = spawnSync(process.execPath, [guardScript, '--check-cohesion-coupling', join(repoRoot, 'scripts')], {
      encoding: 'utf8',
    });
    assert.equal(repoRes.status, 0);
  });
});
