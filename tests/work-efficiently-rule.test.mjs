import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const repoRoot = resolve(import.meta.dirname, '..');

describe('Axiom 96: Work Efficiently Global Rule Parity', () => {
  it('enforces Work Efficiently batching and no-skip-checks in GEMINI.md, worker.md, and operating-invariants-full.md', () => {
    const gemini = readFileSync(join(repoRoot, 'GEMINI.md'), 'utf8');
    const worker = readFileSync(join(repoRoot, 'worker.md'), 'utf8');
    const invariants = readFileSync(
      join(repoRoot, 'skills', 'pstack-openspec', 'references', 'operating-invariants-full.md'),
      'utf8'
    );

    assert.match(gemini, /Work Efficiently/);
    assert.match(gemini, /&&/);
    assert.match(gemini, /绝不等于跳过门禁或校验/);

    assert.match(worker, /WORK_EFFICIENTLY_BATCHING_AXIOM/);
    assert.match(worker, /never skip checks/i);

    assert.match(invariants, /WORK_EFFICIENTLY_BATCHING_AXIOM/);
    assert.match(invariants, /绝不允许以节省轮次为由跳过/);
  });
});
