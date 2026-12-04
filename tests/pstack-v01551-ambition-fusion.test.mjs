import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  checkLocalUpstreamMirror,
  validateAmbitionReframe,
  validateNoProseAblation,
} from '../scripts/check-pstack-sync.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

test('upstream pstack mirror is synced to >= 0.15.51 with /no-prose and Lean 4 /statechart', () => {
  const upstreamDir = path.join(REPO_ROOT, 'bundle', 'pstack-upstream');
  const res = checkLocalUpstreamMirror(upstreamDir);
  assert.equal(res.valid, true, `Mirror violations: ${JSON.stringify(res.violations)}`);
  assert.equal(res.version, '0.15.51');

  const statechart = fs.readFileSync(path.join(upstreamDir, 'skills', 'statechart', 'SKILL.md'), 'utf8');
  assert.ok(/lean\s*4|lean4/i.test(statechart), 'statechart/SKILL.md must include Lean 4 support');

  const noProse = fs.readFileSync(path.join(upstreamDir, 'skills', 'no-prose', 'SKILL.md'), 'utf8');
  assert.ok(noProse.includes('blinded ablation'), 'no-prose/SKILL.md must include blinded ablation');
});

test('route-map preserves 23 playbooks and registers no-prose & ambition-reframe companions', () => {
  const routeMap = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, 'docs', 'pstack-openspec-route-map.json'), 'utf8')
  );
  assert.equal(routeMap.pstackVersion, '0.15.51');
  assert.equal(routeMap.pstackCommit, 'aa9d1df');
  assert.equal(routeMap.routes.length, 23, 'Must preserve exactly 23 playbooks');

  const companionIds = new Set((routeMap.companionSkills || []).map((c) => c.id));
  assert.ok(companionIds.has('reframe'));
  assert.ok(companionIds.has('no-prose'));
  assert.ok(companionIds.has('ambition-reframe'));
});

test('validateAmbitionReframe enforces all 4 elevation axes (Altitude, Depth, Range, Outside Judge)', () => {
  const incomplete = validateAmbitionReframe({
    altitude: 'Own CI reliability rather than one flaky test',
    depth: '',
    range: 'Adopt property-based fuzzing from compiler testing',
    outsideJudge: '',
  });
  assert.equal(incomplete.valid, false);
  assert.ok(incomplete.violations.some((v) => v.code === 'AMBITION_AXIS_INCOMPLETE_BLOCKED'));

  const complete = validateAmbitionReframe({
    altitude: 'Own end-to-end invariant enforcement across all harnesses',
    depth: 'Use AST/ESM L2 guards and real exit code 1 falsification',
    range: 'Adopt TLA+/Lean4 formal state modeling and blinded ablation',
    outsideJudge: 'Independent blind auditor + CI matrix',
  });
  assert.equal(complete.valid, true);
});

test('validateNoProseAblation blocks prose deletion without L2 sinking or byte increase', () => {
  const unsunk = validateNoProseAblation({
    enforceableSunkToL2: false,
    bytesBefore: 8200,
    bytesAfter: 7600,
  });
  assert.equal(unsunk.valid, false);
  assert.ok(unsunk.violations.some((v) => v.code === 'NO_PROSE_ABLATION_UNVERIFIED_BLOCKED'));

  const valid = validateNoProseAblation({
    enforceableSunkToL2: true,
    bytesBefore: 8044,
    bytesAfter: 7870,
  });
  assert.equal(valid.valid, true);
});
