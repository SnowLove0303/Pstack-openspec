import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  GOVERNANCE_CORPUS_PATHS,
  readGovernanceCorpus,
} from '../governance-corpus.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');

test('governance corpus links the compact entry to detailed v3.00 hub files', () => {
  assert.deepEqual(GOVERNANCE_CORPUS_PATHS, [
    'GEMINI.md',
    'skills/pstack-openspec/SKILL.md',
    'skills/pstack-openspec/references/operating-invariants-full.md',
    'skills/ai-harness-openspec/SKILL.md',
  ]);
  const corpus = readGovernanceCorpus(repoRoot);
  assert.match(corpus, /Verifier Isolation & Anti-Patching Axiom/);
  assert.match(corpus, /SYSTEMIC_PROBLEM_BRAINSTORM_&_STRUCTURAL_PREVENTION_AXIOM/);
  assert.match(corpus, /PROBLEM_LEDGER_INCREMENTAL_MERGE_&_RULING_GATE_AXIOM/);
});

test('governance corpus refuses an incomplete hub instead of silently passing', () => {
  const temp = mkdtempSync(path.join(tmpdir(), 'ps-governance-corpus-'));
  try {
    writeFileSync(path.join(temp, 'GEMINI.md'), '# partial', 'utf8');
    mkdirSync(path.join(temp, 'skills'), { recursive: true });
    assert.throws(() => readGovernanceCorpus(temp), /ENOENT/);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});
