import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const repoRoot = resolve(import.meta.dirname, '..');

describe('Axiom 97: Universality-Driven High Cohesion & Low Coupling Parity', () => {
  it('enforces Axiom 97 in GEMINI.md, worker.md, and operating-invariants-full.md', () => {
    const gemini = readFileSync(join(repoRoot, 'GEMINI.md'), 'utf8');
    const worker = readFileSync(join(repoRoot, 'worker.md'), 'utf8');
    const invariants = readFileSync(
      join(repoRoot, 'skills', 'pstack-openspec', 'references', 'operating-invariants-full.md'),
      'utf8'
    );

    assert.match(gemini, /高内聚低耦合（Axiom 97）/);
    assert.match(gemini, /SSOT/);
    assert.match(gemini, /Category 4/);

    assert.match(worker, /HIGH_COHESION_LOW_COUPLING_UNIVERSALITY_AXIOM/);
    assert.match(worker, /SSOT APIs/);

    assert.match(invariants, /HIGH_COHESION_LOW_COUPLING_UNIVERSALITY_AXIOM/);
    assert.match(invariants, /git diff == 0/);
  });
});
