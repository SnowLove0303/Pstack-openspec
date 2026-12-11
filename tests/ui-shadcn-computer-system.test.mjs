import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { checkUiContent, validateUiComputerAcceptanceReport } from '../scripts/check-ui-slop.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

test('1. Blocks Tailwind arbitrary px/hex token drift (UI_TAILWIND_ARBITRARY_TOKEN_DRIFT_BLOCKED)', () => {
  const driftedMarkup = `
    <div className="p-[13px] bg-[#ff00aa] text-sm">
      <button type="button" className="rounded-md bg-primary text-primary-foreground">Save</button>
    </div>
  `;
  const res = checkUiContent(driftedMarkup, 'TokenDrift.tsx');
  assert.equal(res.valid, false);
  assert.ok(res.violations.some((v) => v.code === 'UI_TAILWIND_ARBITRARY_TOKEN_DRIFT_BLOCKED'));
});

test('2. Blocks non-semantic clickable div/span lacking role for Computer Use Accessibility Tree', () => {
  const nonSemanticMarkup = `
    <div className="flex items-center gap-2" onClick={handleRun}>
      <span>Execute</span>
    </div>
  `;
  const res = checkUiContent(nonSemanticMarkup, 'ClickableDiv.tsx');
  assert.equal(res.valid, false);
  assert.ok(res.violations.some((v) => v.code === 'UI_COMPUTER_NON_SEMANTIC_INTERACTIVE_BLOCKED'));

  const semanticMarkup = `
    <button type="button" className="inline-flex items-center gap-2 rounded-md px-3 py-2" onClick={handleRun}>
      Run
    </button>
  `;
  const cleanRes = checkUiContent(semanticMarkup, 'SemanticButton.tsx');
  assert.equal(cleanRes.valid, true, `Unexpected violations: ${JSON.stringify(cleanRes.violations)}`);
});

test('3. validateUiComputerAcceptanceReport enforces all 5 shadcn+Tailwind+Computer layers fail-closed', () => {
  const incompleteReport = {
    staticContract: { passed: true },
    componentIsolation: { passed: true },
    accessibilityTree: { passed: true, a11yViolations: 1 },
    visualRegression: { passed: true },
    computerRuntime: { passed: true, consoleErrors: 2, networkFailures: 0, mcpDriver: 'playwright-mcp' },
  };
  const badRes = validateUiComputerAcceptanceReport(incompleteReport);
  assert.equal(badRes.valid, false);
  assert.ok(badRes.violations.some((v) => v.code === 'UI_COMPUTER_ACCEPTANCE_INCOMPLETE_BLOCKED'));
  assert.ok(badRes.violations.length >= 2);

  const validReport = {
    staticContract: { passed: true },
    componentIsolation: { passed: true },
    accessibilityTree: { passed: true, a11yViolations: 0 },
    visualRegression: { passed: true, viewports: ['1440x900', '1280x800'] },
    computerRuntime: { passed: true, consoleErrors: 0, networkFailures: 0, mcpDriver: 'playwright-mcp' },
  };
  const goodRes = validateUiComputerAcceptanceReport(validReport);
  assert.equal(goodRes.valid, true, `Unexpected violations: ${JSON.stringify(goodRes.violations)}`);
});

test('4. /ui-dev slash command and mandatory L1 parity exist across GEMINI.md, Skill, and invariants', () => {
  assert.ok(existsSync(path.join(repoRoot, 'workflows/ui-dev.md')), 'Missing workflows/ui-dev.md');
  const uiDevWorkflow = readFileSync(path.join(repoRoot, 'workflows/ui-dev.md'), 'utf8');
  assert.match(uiDevWorkflow, /shadcn\/ui \+ Tailwind CSS \+ Computer/);
  assert.match(uiDevWorkflow, /guard:ui-slop/);

  const psGuide = readFileSync(path.join(repoRoot, 'workflows/ps-guide.md'), 'utf8');
  assert.match(psGuide, /\/ui-dev/);

  const slashGuide = readFileSync(path.join(repoRoot, 'docs/SLASH_COMMANDS_GUIDE.md'), 'utf8');
  assert.match(slashGuide, /\/ui-dev/);

  const geminiMd = readFileSync(path.join(repoRoot, 'GEMINI.md'), 'utf8');
  assert.match(geminiMd, /shadcn \+ Tailwind \+ Computer/);
  assert.match(geminiMd, /\/ui-dev/);

  const invariants = readFileSync(
    path.join(repoRoot, 'skills/pstack-openspec/references/operating-invariants-full.md'),
    'utf8'
  );
  assert.match(invariants, /UI_SHADCN_TAILWIND_COMPUTER_MANDATORY_PROTOCOL/);

  const uiSkill = readFileSync(path.join(repoRoot, 'skills/ui-ux-design-engineering/SKILL.md'), 'utf8');
  assert.match(uiSkill, /UI_TAILWIND_ARBITRARY_TOKEN_DRIFT_BLOCKED/);
  assert.match(uiSkill, /UI_COMPUTER_NON_SEMANTIC_INTERACTIVE_BLOCKED/);
  assert.match(uiSkill, /UI_COMPUTER_ACCEPTANCE_INCOMPLETE_BLOCKED/);
});
