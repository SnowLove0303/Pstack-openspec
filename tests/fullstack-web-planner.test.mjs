import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const TOOLKIT_DIR = path.join(REPO_ROOT, 'skills', 'fullstack-web-planner');

test('fullstack-web-planner stores flat named .md skills with zero Ps-openspec references', () => {
  const expectedFiles = [
    'SKILL.md',
    'brainstorming.md',
    'requirement-spec.md',
    'writing-plans.md',
    'desktop-exe-development.md',
  ];

  for (const rel of expectedFiles) {
    const full = path.join(TOOLKIT_DIR, rel);
    assert.ok(fs.existsSync(full), `Missing toolkit skill file: ${rel}`);
    const content = fs.readFileSync(full, 'utf8');
    assert.equal(/ps-openspec|pstack-openspec|ps-hub/i.test(content), false, `${rel} must not mention Ps-openspec or ps-hub`);
  }

  const brainstorming = fs.readFileSync(path.join(TOOLKIT_DIR, 'brainstorming.md'), 'utf8');
  assert.ok(brainstorming.includes('You are very good at building.'), 'brainstorming.md must preserve authentic Obra content');
  assert.ok(brainstorming.includes('L0–L4'), 'brainstorming.md must integrate L0-L4 layering principles');

  const writingPlans = fs.readFileSync(path.join(TOOLKIT_DIR, 'writing-plans.md'), 'utf8');
  assert.ok(writingPlans.includes('Write implementation plans for an engineer who has not seen this codebase'), 'writing-plans.md must preserve authentic Obra content');
  assert.ok(writingPlans.includes('L0–L4'), 'writing-plans.md must integrate L0-L4 layering principles');
});

test('desktop-exe-development.md inside toolkit is an exact byte-identical copy of source', () => {
  const copied = fs.readFileSync(path.join(TOOLKIT_DIR, 'desktop-exe-development.md'), 'utf8');
  const source = fs.readFileSync(path.join(REPO_ROOT, 'skills', 'desktop-exe-development', 'SKILL.md'), 'utf8');
  assert.equal(copied, source, 'Copied desktop-exe-development.md must be byte-identical to source');
});

test('fullstack-web-planner is registered in toolbox-index.json, sync-to-global.mjs, and packaged as zip', () => {
  const toolbox = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'docs', 'toolbox-index.json'), 'utf8'));
  const entry = toolbox.skills.find((s) => s.id === 'fullstack-web-planner');
  assert.ok(entry, 'Must be registered in docs/toolbox-index.json');
  assert.equal(entry.path, '~/.gemini/ps-hub/skills/fullstack-web-planner/SKILL.md');

  const syncScript = fs.readFileSync(path.join(REPO_ROOT, 'scripts', 'sync-to-global.mjs'), 'utf8');
  assert.ok(syncScript.includes("'fullstack-web-planner'"), 'Must be listed in SKILLS_TO_HUB in sync-to-global.mjs');

  const zipPath = path.join(REPO_ROOT, 'output', 'fullstack-web-planner.zip');
  assert.ok(fs.existsSync(zipPath), 'output/fullstack-web-planner.zip deliverable must exist');
  assert.ok(fs.statSync(zipPath).size > 4096, 'Zip deliverable must contain the full toolkit');
});
