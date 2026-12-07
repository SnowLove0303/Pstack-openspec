import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  scanWishfulProseRules,
  validateWishUnderstanding,
} from '../scripts/check-pstack-sync.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

test('validateWishUnderstanding enforces rawWish, implicitExpectations, assumedInterfaces, and executableVerifiers', () => {
  const incomplete = validateWishUnderstanding({
    rawWish: '帮我做一个自动整理文档的工具',
    implicitExpectations: [],
    assumedInterfaces: [],
    executableVerifiers: [],
  });
  assert.equal(incomplete.valid, false);
  assert.ok(incomplete.violations.some((v) => v.code === 'WISH_UNDERSTANDING_INCOMPLETE_BLOCKED'));

  const complete = validateWishUnderstanding({
    rawWish: '帮我做一个自动整理文档的工具',
    implicitExpectations: ['不损坏原始模板格式', '支持未知结构显式报错'],
    assumedInterfaces: ['parseSourceDocument(input) -> FactGraph', 'renderWithTemplate(facts, schema) -> Artifact'],
    executableVerifiers: ['node --test tests/doc-pipeline.test.mjs (Exit Code 0)'],
  });
  assert.equal(complete.valid, true);
  assert.equal(complete.violations.length, 0);
});

test('scanWishfulProseRules blocks ungrounded imperative wishful prose and allows grounded rules or [JUDGMENT_GATE]', () => {
  const wishful = scanWishfulProseRules(`
# Rules
- 请记得小心处理所有边界情况，不要忘记检查安全。
- Always remember to keep the codebase clean.
`);
  assert.equal(wishful.valid, false);
  assert.equal(wishful.violations.length, 2);
  assert.ok(wishful.violations.every((v) => v.code === 'WISHFUL_PROSE_RULE_DETECTED'));

  const grounded = scanWishfulProseRules(`
# Rules
- 请记得运行 \`npm run guard:anti-hardcoding\` 验证通用性（Exit Code 0）。
- 遇到业务新旧冲突时务必注意停等用户确认（\`[JUDGMENT_GATE]\`）。
`);
  assert.equal(grounded.valid, true);
  assert.equal(grounded.violations.length, 0);
});

test('wish-driven understanding is wired into ps-gate1, no-prose, and route-map (23 playbooks preserved)', () => {
  const gate1 = fs.readFileSync(path.join(REPO_ROOT, 'workflows', 'ps-gate1.md'), 'utf8');
  assert.ok(gate1.includes('validateWishUnderstanding'), 'ps-gate1.md must reference validateWishUnderstanding');

  const noProse = fs.readFileSync(path.join(REPO_ROOT, 'workflows', 'no-prose.md'), 'utf8');
  assert.ok(noProse.includes('scanWishfulProseRules'), 'no-prose.md must reference scanWishfulProseRules');

  const routeMap = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'docs', 'pstack-openspec-route-map.json'), 'utf8'));
  assert.equal(routeMap.routes.length, 23);
  assert.ok((routeMap.companionSkills || []).some((c) => c.id === 'wish-driven-understanding'));
});
