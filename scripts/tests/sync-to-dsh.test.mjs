import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  buildDshGlobalInstructions,
  buildDshToolboxIndex,
  buildDshWorkflowSkill,
  syncAllToDsh,
} from '../sync-to-dsh.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');

function dshPath(targetRoot, rawPath) {
  const prefix = '~/.dsh/';
  assert.ok(rawPath.startsWith(prefix), `Unexpected DSH toolbox path: ${rawPath}`);
  return path.join(targetRoot, rawPath.slice(prefix.length).replaceAll('/', path.sep));
}

test('sync-to-dsh installs a complete idempotent Single-Entry Hub', () => {
  const tempRoot = mkdtempSync(path.join(tmpdir(), 'ps-openspec-dsh-sync-'));
  try {
    const firstRun = syncAllToDsh(tempRoot);
    assert.ok(firstRun > 0, 'initial sync must update the target');
    assert.equal(syncAllToDsh(tempRoot), 0, 'second sync must be idempotent');

    const expectedFiles = [
      'AGENTS.md',
      'ps-toolbox-index.json',
      'pstack-openspec-route-map.json',
      'skills/orbitstack-pstack-openspec/SKILL.md',
      'skills/ps-gate1/SKILL.md',
      'skills/ps-verify/SKILL.md',
      'ps-hub/skills/pstack-openspec/SKILL.md',
      'ps-hub/skills/ai-harness-openspec/SKILL.md',
      'ps-hub/scripts/pstack-handoff.mjs',
      'ps-hub/scripts/governance-corpus.mjs',
      'ps-hub/scripts/check-single-entry-hub.mjs',
      'ps-hub/docs/toolbox-index.json',
      'ps-hub/workflows/ps-gate1.md',
      'ps-hub/bundle/pstack-upstream/skills/poteto-mode/SKILL.md',
      'ps-hub/GEMINI.md',
      'ps-hub/worker.md',
    ];
    for (const relativePath of expectedFiles) {
      assert.ok(existsSync(path.join(tempRoot, relativePath)), `missing DSH global asset: ${relativePath}`);
    }
    assert.equal(existsSync(path.join(tempRoot, '.gemini')), false, 'sync must not create a Gemini host directory');
    assert.equal(existsSync(path.join(tempRoot, '.codex')), false, 'sync must not create a Codex host directory');

    const agents = readFileSync(path.join(tempRoot, 'AGENTS.md'), 'utf8');
    assert.match(agents, /DeepSeek Harness 全局总开关/);
    assert.match(agents, /先用 DSH `skill` 工具加载唯一模型可见入口 `orbitstack-pstack-openspec`/);
    assert.match(agents, /`~\/\.dsh\/ps-hub\/`/);
    assert.doesNotMatch(agents, /~\/\.gemini\/ps-hub/);
    assert.doesNotMatch(agents, /@ember|models\/muse-ember-1\.1/);
    assert.ok(Buffer.byteLength(agents, 'utf8') < 65536, 'generated DSH global instructions exceed DSH budget');

    const index = JSON.parse(readFileSync(path.join(tempRoot, 'ps-toolbox-index.json'), 'utf8'));
    assert.equal(index.host, 'DeepSeek Harness');
    assert.equal(index.hubRoot, '~/.dsh/ps-hub');
    assert.equal(index.skills.length, 12);
    const sourceIndex = JSON.parse(readFileSync(path.join(repoRoot, 'docs', 'toolbox-index.json'), 'utf8'));
    assert.equal(Object.keys(index.l2Guards).length, Object.keys(sourceIndex.l2Guards).length, 'must index all l2Guards from source');
    for (const skill of index.skills) {
      for (const field of ['path', 'references', 'hardRules', 'script']) {
        if (!skill[field]) continue;
        const resolved = dshPath(tempRoot, skill[field]);
        assert.ok(existsSync(resolved), `missing indexed skill resource: ${skill[field]}`);
      }
    }
    for (const [name, rawPath] of Object.entries(index.l2Guards)) {
      assert.ok(existsSync(dshPath(tempRoot, rawPath)), `missing indexed guard ${name}: ${rawPath}`);
    }

    const workflow = readFileSync(path.join(tempRoot, 'skills', 'ps-gate1', 'SKILL.md'), 'utf8');
    assert.match(workflow, /^name: ps-gate1$/m);
    assert.match(workflow, /^disable-model-invocation: true$/m);
    assert.match(workflow, /^user-invocable: true$/m);
    assert.match(workflow, /DSH host adapter/);
    assert.doesNotMatch(workflow, /~\/\.gemini\/ps-hub/);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test('DSH generated content builders reject unexpected source shapes', () => {
  assert.throws(() => buildDshGlobalInstructions('# not the expected entry'), /Unexpected GEMINI.md title/);
  assert.throws(() => buildDshWorkflowSkill('no frontmatter', 'ps-gate1'), /no parseable frontmatter/);

  const sourceIndex = JSON.parse(readFileSync(path.join(repoRoot, 'docs', 'toolbox-index.json'), 'utf8'));
  const index = buildDshToolboxIndex(sourceIndex);
  assert.equal(index.l2Guards.singleEntryHub, '~/.dsh/ps-hub/scripts/check-single-entry-hub.mjs');
  assert.equal(index.l2Guards.protectedInvariants, '~/.dsh/ps-hub/scripts/audit-protected-invariants.mjs');
  for (const value of Object.values(index.l2Guards)) {
    assert.doesNotMatch(value, /\.gemini/);
  }
});
