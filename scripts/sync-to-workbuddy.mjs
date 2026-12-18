#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { syncDirectory, syncFile } from './sync-to-global.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const repoRoot = resolve(__dirname, '..');
const userProfile = process.env.USERPROFILE || homedir();
export const DEFAULT_WORKBUDDY_HOME = resolve(process.env.WORKBUDDY_HOME || join(userProfile, '.workbuddy'));
export const WORKBUDDY_GLOBAL_RULE_PATH = 'rules/ps-openspec-global.md';
export const WORKBUDDY_RULE_MAX_CHARS = 40000;

function writeIfChanged(dest, content) {
  if (existsSync(dest) && readFileSync(dest, 'utf8') === content) return false;
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, content, 'utf8');
  console.log(`[Sync] Updated: ${dest}`);
  return true;
}

export function buildWorkbuddyGlobalInstructions(gemini) {
  let text = String(gemini).replace(/\r\n/g, '\n');
  const title = '# 全局总开关 (Global Instructions — Ps-openspec Single-Entry Hub)';
  if (!text.includes(title)) {
    throw new Error('Unexpected GEMINI.md title; cannot build WorkBuddy global instructions.');
  }
  text = text.replace(
    title,
    '# WorkBuddy 全局总开关 (Global Instructions — Ps-openspec v3.00 Single-Entry Hub)',
  );
  text = text.replace(
    '> 本文件为 Antigravity 唯一全局常驻规则。为节省额度并防截断，专项技能、L2 脚本与操作纪律均收纳于 `Ps-openspec` 工具箱按需调用。',
    '> 本文件由 Ps-openspec v3.00 的 `GEMINI.md` 适配为 WorkBuddy 全局常驻规则（`~/.workbuddy/rules/ps-openspec-global.md`，`alwaysApply: true`）。为节省额度并防截断，专项技能、L2 脚本与操作纪律均收纳于 `Ps-openspec` 工具箱按需调用。',
  );

  text = text.replaceAll('~/.gemini/ps-hub', '~/.workbuddy/ps-hub');
  text = text.replaceAll('~/.gemini/pstack-openspec-route-map.json', '~/.workbuddy/pstack-openspec-route-map.json');
  text = text.replaceAll('~/.gemini/ps-toolbox-index.json', '~/.workbuddy/ps-toolbox-index.json');
  text = text.replaceAll('~/.gemini/ps-toolbox', '~/.workbuddy/ps-toolbox');
  text = text.replaceAll('~/.gemini/', '~/.workbuddy/');
  text = text.replace(
    '改码优先 `vscode-review`；',
    '改码后用 `git diff` 检阅（`code --reuse-window --diff <base> <proposed>` 可用时用之；WorkBuddy 无 `review_diff_in_vscode` 时如实说明）；',
  );
  text = text.replace(
    /，Subagent 默认 `Model: "@ember"`、Swarm 默认 `model: "models\/muse-ember-1\.1"`（按 `route-map\.json` 兜底）。/,
    '，并按 `route-map.json` 与 WorkBuddy 当前可用模型配置选型。',
  );

  const reusePattern = /^- \*\*复用优先\*\*：.*$/m;
  if (!reusePattern.test(text) || text.includes('~/.gemini/')) {
    throw new Error('Unexpected GEMINI.md content; cannot adapt reuse rule to WorkBuddy.');
  }
  text = text.replace(
    reusePattern,
    '- **复用优先**：派发前先查 `TaskList` 与当前会话已有 Agent；同职责域、连续修复或持有未提交分支/服务状态时，优先复用已有同职能 Agent，避免重复冷启动。仅在用户明确授权且确认需要隔离/并行时，才调用 WorkBuddy `Agent` 工具派生新子代理，并附完整无损交接胶囊。',
  );

  const hostBlock = [
    '> **WorkBuddy 主机适配（强制）**：开始任何任务时，先用 `Skill` 工具加载唯一模型可见入口 `orbitstack-pstack-openspec`（`~/.workbuddy/skills/orbitstack-pstack-openspec/SKILL.md`）；其正文含完整的 WorkBuddy 路径与工具映射。工具箱根是 `~/.workbuddy/ps-hub/`，索引是 `~/.workbuddy/ps-toolbox-index.json`，路由表是 `~/.workbuddy/pstack-openspec-route-map.json`。上游文档中的旧宿主路径一律按入口技能的映射解释，不使用旧 `.gemini` 目录。项目 OpenSpec 初始化用 `openspec init --tools codebuddy --no-animation`。WorkBuddy 无 `manage_subagents` / `swarm` / `review_diff_in_vscode` 时，按入口技能的等价物或限制执行并如实报告。',
  ].join('');
  if (!text.includes('\n## 1.')) throw new Error('Cannot locate GEMINI.md section 1 for WorkBuddy host banner.');
  text = text.replace('\n## 1.', `\n\n${hostBlock}\n\n## 1.`);

  const frontmatter = [
    '---',
    'description: "Ps-openspec v3.00 全局总开关：强制双门禁、PStack 路由与按需工具箱调用"',
    'alwaysApply: true',
    'enabled: true',
    '---',
    '',
    '',
  ].join('\n');
  const output = `${frontmatter}${text.endsWith('\n') ? text : `${text}\n`}`;
  if (output.length > WORKBUDDY_RULE_MAX_CHARS) {
    throw new Error(`WorkBuddy global rule exceeds ${WORKBUDDY_RULE_MAX_CHARS} characters (${output.length}).`);
  }
  return output;
}

export function buildWorkbuddyWorkflowSkill(raw, commandName) {
  const normalized = String(raw).replace(/\r\n/g, '\n');
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(normalized);
  if (!match) throw new Error(`Workflow ${commandName} has no parseable frontmatter.`);
  const descriptionLine = match[1]
    .split('\n')
    .find((line) => /^description:\s*/.test(line));
  if (!descriptionLine) throw new Error(`Workflow ${commandName} has no description.`);
  const description = JSON.parse(descriptionLine.replace(/^description:\s*/, '').trim());

  let body = match[2].trim();
  body = body.replaceAll('~/.gemini/ps-hub', '~/.workbuddy/ps-hub');
  body = body.replaceAll('~/.gemini/pstack-openspec-route-map.json', '~/.workbuddy/pstack-openspec-route-map.json');
  body = body.replaceAll('~/.gemini/', '~/.workbuddy/');

  return [
    '---',
    `name: ${commandName}`,
    `description: ${JSON.stringify(description)}`,
    'disable-model-invocation: true',
    '---',
    '',
    '> **WorkBuddy host adapter:** This is the Ps-openspec v3.00 workflow `' + commandName + '`. The hub root is `~/.workbuddy/ps-hub`; never resolve hub assets from the legacy `~/.gemini` path.',
    '>',
    '> Use WorkBuddy tools (`Skill`, `Read`, `Grep`, `Glob`, `Bash`/`PowerShell`, `Edit`, `Write`, `AskUserQuestion`, `TaskCreate`/`TaskUpdate`). `review_diff_in_vscode` is unavailable: use `git diff` and `code --reuse-window --diff <base> <proposed>` when available. There is no `manage_subagents`/`swarm` tool: check `TaskList` and reuse agents through `SendMessage`; spawn a new WorkBuddy `Agent` only with explicit authorization and a lossless handoff capsule. OpenSpec `tasks.md` is the only durable task state. Read `~/.workbuddy/skills/orbitstack-pstack-openspec/SKILL.md` for the full WorkBuddy host mapping whenever it is not already loaded.',
    '',
    body,
    '',
  ].join('\n');
}

export function buildWorkbuddyToolboxIndex(sourceIndex) {
  const index = JSON.parse(JSON.stringify(sourceIndex));
  index.hubRoot = '~/.workbuddy/ps-hub';
  index.localToolboxRoot = '~/.workbuddy/ps-toolbox';
  index.host = 'WorkBuddy';
  const prefix = '~/.gemini/ps-hub/';
  const rewrite = (value) => (
    typeof value === 'string' && value.startsWith(prefix)
      ? `~/.workbuddy/ps-hub/${value.slice(prefix.length)}`
      : value
  );
  for (const skill of index.skills) {
    for (const field of ['path', 'references', 'hardRules', 'script']) {
      if (skill[field] !== undefined) skill[field] = rewrite(skill[field]);
    }
  }
  for (const key of Object.keys(index.l2Guards || {})) {
    index.l2Guards[key] = rewrite(index.l2Guards[key]);
  }
  return index;
}

export function syncAllToWorkbuddy(targetRoot = DEFAULT_WORKBUDDY_HOME) {
  const resolvedTarget = resolve(targetRoot);
  console.log('=== OrbitStack Single-Entry Ps-openspec Hub Sync Starting ===');
  console.log(`Source Repo Root: ${repoRoot}`);
  console.log(`Target WorkBuddy Home: ${resolvedTarget}`);

  let updatedCount = 0;
  const psHubRoot = join(resolvedTarget, 'ps-hub');

  updatedCount += syncDirectory(
    join(repoRoot, 'orbitstack-workbuddy'),
    join(resolvedTarget, 'skills', 'orbitstack-pstack-openspec'),
  );

  const skillsRoot = join(repoRoot, 'skills');
  for (const entry of readdirSync(skillsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    updatedCount += syncDirectory(
      join(skillsRoot, entry.name),
      join(psHubRoot, 'skills', entry.name),
    );
  }

  for (const entry of readdirSync(join(repoRoot, 'scripts'), { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    if (syncFile(join(repoRoot, 'scripts', entry.name), join(psHubRoot, 'scripts', entry.name))) {
      updatedCount += 1;
    }
  }
  for (const directory of ['docs', 'workflows']) {
    updatedCount += syncDirectory(
      join(repoRoot, directory),
      join(psHubRoot, directory),
    );
  }
  updatedCount += syncDirectory(
    join(repoRoot, 'bundle', 'pstack-upstream'),
    join(psHubRoot, 'bundle', 'pstack-upstream'),
  );
  for (const file of ['GEMINI.md', 'worker.md']) {
    if (syncFile(join(repoRoot, file), join(psHubRoot, file))) updatedCount += 1;
  }

  if (syncFile(
    join(repoRoot, 'docs', 'pstack-openspec-route-map.json'),
    join(resolvedTarget, 'pstack-openspec-route-map.json'),
  )) {
    updatedCount += 1;
  }

  const sourceIndex = JSON.parse(readFileSync(join(repoRoot, 'docs', 'toolbox-index.json'), 'utf8'));
  if (writeIfChanged(
    join(resolvedTarget, 'ps-toolbox-index.json'),
    `${JSON.stringify(buildWorkbuddyToolboxIndex(sourceIndex), null, 2)}\n`,
  )) {
    updatedCount += 1;
  }

  if (writeIfChanged(
    join(resolvedTarget, WORKBUDDY_GLOBAL_RULE_PATH),
    buildWorkbuddyGlobalInstructions(readFileSync(join(repoRoot, 'GEMINI.md'), 'utf8')),
  )) {
    updatedCount += 1;
  }

  for (const entry of readdirSync(join(repoRoot, 'workflows'), { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue;
    const commandName = entry.name.slice(0, -3);
    if (writeIfChanged(
      join(resolvedTarget, 'skills', commandName, 'SKILL.md'),
      buildWorkbuddyWorkflowSkill(readFileSync(join(repoRoot, 'workflows', entry.name), 'utf8'), commandName),
    )) {
      updatedCount += 1;
    }
  }

  console.log(`[OK] WorkBuddy Single-Entry Hub sync completed. Total operations: ${updatedCount}`);
  return updatedCount;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    syncAllToWorkbuddy();
    process.exit(0);
  } catch (error) {
    console.error('[Error] WorkBuddy sync failed:', error);
    process.exit(1);
  }
}
