import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  WORKBUDDY_GLOBAL_RULE_PATH,
  WORKBUDDY_RULE_MAX_CHARS,
  buildWorkbuddyGlobalInstructions,
  buildWorkbuddyToolboxIndex,
  buildWorkbuddyWorkflowSkill,
  syncAllToWorkbuddy,
} from '../sync-to-workbuddy.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');

function workbuddyPath(targetRoot, rawPath) {
  const prefix = '~/.workbuddy/';
  assert.ok(rawPath.startsWith(prefix), `Unexpected WorkBuddy toolbox path: ${rawPath}`);
  return path.join(targetRoot, rawPath.slice(prefix.length).replaceAll('/', path.sep));
}

test('sync-to-workbuddy installs a complete idempotent Single-Entry Hub', () => {
  const tempRoot = mkdtempSync(path.join(tmpdir(), 'ps-openspec-workbuddy-sync-'));
  try {
    const firstRun = syncAllToWorkbuddy(tempRoot);
    assert.ok(firstRun > 0, 'initial sync must update the target');
    assert.equal(syncAllToWorkbuddy(tempRoot), 0, 'second sync must be idempotent');

    const expectedFiles = [
      WORKBUDDY_GLOBAL_RULE_PATH,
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
      assert.ok(existsSync(path.join(tempRoot, relativePath)), `missing WorkBuddy global asset: ${relativePath}`);
    }
    assert.equal(existsSync(path.join(tempRoot, '.gemini')), false, 'sync must not create a Gemini host directory');
    assert.equal(existsSync(path.join(tempRoot, '.dsh')), false, 'sync must not create a DSH host directory');
    assert.equal(existsSync(path.join(tempRoot, '.codex')), false, 'sync must not create a Codex host directory');

    const rules = readFileSync(path.join(tempRoot, WORKBUDDY_GLOBAL_RULE_PATH), 'utf8');
    assert.match(rules, /^---\n/);
    assert.match(rules, /^alwaysApply: true$/m);
    assert.match(rules, /^enabled: true$/m);
    assert.match(rules, /WorkBuddy 全局总开关/);
    assert.match(rules, /先用 `Skill` 工具加载唯一模型可见入口 `orbitstack-pstack-openspec`/);
    assert.match(rules, /`~\/\.workbuddy\/ps-hub\/`/);
    assert.match(rules, /openspec init --tools codebuddy --no-animation/);
    assert.doesNotMatch(rules, /~\/\.gemini\//);
    assert.doesNotMatch(rules, /@ember|models\/muse-ember-1\.1/);
    assert.ok(rules.length <= WORKBUDDY_RULE_MAX_CHARS, 'generated WorkBuddy global rules exceed the 40k rule limit');

    const index = JSON.parse(readFileSync(path.join(tempRoot, 'ps-toolbox-index.json'), 'utf8'));
    assert.equal(index.host, 'WorkBuddy');
    assert.equal(index.hubRoot, '~/.workbuddy/ps-hub');
    assert.equal(index.localToolboxRoot, '~/.workbuddy/ps-toolbox');
    assert.equal(index.skills.length, 12);
    const sourceIndex = JSON.parse(readFileSync(path.join(repoRoot, 'docs', 'toolbox-index.json'), 'utf8'));
    assert.equal(Object.keys(index.l2Guards).length, Object.keys(sourceIndex.l2Guards).length, 'must index all l2Guards from source');
    for (const [name, value] of Object.entries(index.l2Guards)) {
      assert.ok(value.startsWith('~/.workbuddy/ps-hub/'), `guard ${name} must resolve under ~/.workbuddy/ps-hub: ${value}`);
    }
    for (const skill of index.skills) {
      for (const field of ['path', 'references', 'hardRules', 'script']) {
        if (!skill[field]) continue;
        const resolved = workbuddyPath(tempRoot, skill[field]);
        assert.ok(existsSync(resolved), `missing indexed skill resource: ${skill[field]}`);
      }
    }
    for (const [name, rawPath] of Object.entries(index.l2Guards)) {
      assert.ok(existsSync(workbuddyPath(tempRoot, rawPath)), `missing indexed guard ${name}: ${rawPath}`);
    }

    const workflow = readFileSync(path.join(tempRoot, 'skills', 'ps-gate1', 'SKILL.md'), 'utf8');
    assert.match(workflow, /^name: ps-gate1$/m);
    assert.match(workflow, /^disable-model-invocation: true$/m);
    assert.match(workflow, /WorkBuddy host adapter/);
    assert.doesNotMatch(workflow, /~\/\.gemini\/ps-hub/);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test('WorkBuddy generated content builders reject unexpected source shapes', () => {
  assert.throws(() => buildWorkbuddyGlobalInstructions('# not the expected entry'), /Unexpected GEMINI\.md title/);
  assert.throws(
    () => buildWorkbuddyGlobalInstructions('# 全局总开关 (Global Instructions — Ps-openspec Single-Entry Hub)\n'),
    /cannot adapt reuse rule/,
  );
  assert.throws(() => buildWorkbuddyWorkflowSkill('no frontmatter', 'ps-gate1'), /no parseable frontmatter/);

  const sourceIndex = JSON.parse(readFileSync(path.join(repoRoot, 'docs', 'toolbox-index.json'), 'utf8'));
  const index = buildWorkbuddyToolboxIndex(sourceIndex);
  assert.equal(index.host, 'WorkBuddy');
  assert.equal(index.l2Guards.singleEntryHub, '~/.workbuddy/ps-hub/scripts/check-single-entry-hub.mjs');
  assert.equal(index.l2Guards.protectedInvariants, '~/.workbuddy/ps-hub/scripts/audit-protected-invariants.mjs');
  for (const value of Object.values(index.l2Guards)) {
    assert.doesNotMatch(value, /\.gemini/);
  }
});
