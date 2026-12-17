import { readFileSync } from 'node:fs';
import path from 'node:path';

export const GOVERNANCE_CORPUS_PATHS = Object.freeze([
  'GEMINI.md',
  'skills/pstack-openspec/SKILL.md',
  'skills/pstack-openspec/references/operating-invariants-full.md',
  'skills/ai-harness-openspec/SKILL.md',
]);

export function readGovernanceCorpus(repoRoot = process.cwd()) {
  return GOVERNANCE_CORPUS_PATHS
    .map((relativePath) => readFileSync(path.join(repoRoot, relativePath), 'utf8'))
    .join('\n');
}
