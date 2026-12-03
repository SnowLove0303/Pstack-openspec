import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

test('fullstack-web-planner SKILL.md is self-contained for Web and free of Ps-openspec references', () => {
  const skillPath = path.join(REPO_ROOT, 'skills', 'fullstack-web-planner', 'SKILL.md');
  assert.ok(fs.existsSync(skillPath), 'skills/fullstack-web-planner/SKILL.md must exist');
  const content = fs.readFileSync(skillPath, 'utf8');

  assert.equal(/ps-openspec|pstack-openspec|ps-hub/i.test(content), false, 'Must not mention Ps-openspec or ps-hub for Web portability');
  assert.ok(content.includes('需求对齐与架构选型'), 'Must include requirement alignment & architecture selection');
  assert.ok(content.includes('L0–L4'), 'Must include L0-L4 layering methodology');
  assert.ok(content.includes('需求文档构建'), 'Must include requirement spec authoring');
  assert.ok(content.includes('全栈任务拆解规划'), 'Must include full-stack task breakdown');
});

test('fullstack-web-planner includes verbatim desktop-exe-development body without modifying source', () => {
  const newSkill = fs.readFileSync(path.join(REPO_ROOT, 'skills', 'fullstack-web-planner', 'SKILL.md'), 'utf8');
  const desktopSkill = fs.readFileSync(path.join(REPO_ROOT, 'skills', 'desktop-exe-development', 'SKILL.md'), 'utf8');
  const bodyMarker = '# 🖥️ 桌面 EXE 程序开发与打包分发工程规范';
  const desktopBody = desktopSkill.slice(desktopSkill.indexOf(bodyMarker));
  assert.ok(desktopBody.length > 500, 'Source desktop-exe-development body must be extracted');
  assert.ok(newSkill.includes(desktopBody), 'fullstack-web-planner must contain verbatim desktop-exe-development body');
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
  const stat = fs.statSync(zipPath);
  assert.ok(stat.size > 1024, 'Zip deliverable must be non-empty');
});
