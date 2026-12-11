# Specification: `shadcn/ui + Tailwind CSS + Computer` UI System

## ADDED Requirements

### Requirement: Mandatory `shadcn/ui + Tailwind CSS + Computer` UI Development & 5-Layer Acceptance System
Agents performing UI or frontend development MUST use the `shadcn/ui + Tailwind CSS + Computer` architecture and pass all 5 acceptance layers before delivery:
1. **L1 Static Contract & Token Drift**: TypeScript + `guard:ui-slop` / `@shadcn/lint`; block arbitrary Tailwind values (e.g., `p-[13px]`, `bg-[#123456]`) and AI-slop.
2. **L2 Component Isolation & State Completeness**: Verify 5 states (Default, Hover, Focus-Visible, Active, Disabled) and component interactions (e.g., Storybook + Vitest `play` or isolated component tests).
3. **L3 Semantic Accessibility Tree (a11y & Computer Readiness)**: Zero non-semantic clickable `<div>`/`<span>` without `role`, `axe-core` zero serious violations, and clean ARIA roles/labels for Computer Use / Playwright MCP locators.
4. **L4 Visual Regression & Desktop Responsiveness**: Desktop viewport verification (`1440x900` / `1280x800`), light/dark theme parity, zero overflow/clipping/portal occlusion.
5. **L5 Computer Runtime & Telemetry Verification**: Real browser execution via Playwright MCP / Chrome DevTools MCP / Browser Subagent with `consoleErrors === 0` and `networkFailures === 0`.

#### Scenario: Incomplete Computer acceptance report is blocked fail-closed
- **GIVEN** a UI acceptance report missing `computerRuntime` or reporting `consoleErrors > 0` or `a11yViolations > 0`
- **WHEN** `validateUiComputerAcceptanceReport(report)` is evaluated
- **THEN** it MUST return `valid: false` with `UI_COMPUTER_ACCEPTANCE_INCOMPLETE_BLOCKED`.

#### Scenario: Non-semantic interactive div or arbitrary Tailwind token is blocked
- **GIVEN** a `.tsx` component containing `<div onClick={handleRun}>Run</div>` without `role` or using `p-[13px]` / `bg-[#ff00aa]`
- **WHEN** `checkUiContent(content, filePath)` runs
- **THEN** it MUST flag `UI_COMPUTER_NON_SEMANTIC_INTERACTIVE_BLOCKED` and `UI_TAILWIND_ARBITRARY_TOKEN_DRIFT_BLOCKED`.

### Requirement: `/ui-dev` Slash Command
`Ps-openspec` MUST expose `/ui-dev` (`workflows/ui-dev.md`) and sync it to `~/.gemini/config/plugins/ps-openspec/skills/ui-dev/SKILL.md`, guiding Agents through the end-to-end `shadcn + Tailwind + Computer` development and 5-layer acceptance workflow.

#### Scenario: Global sync deploys `/ui-dev` slash command
- **GIVEN** `workflows/ui-dev.md` exists in `Ps-openspec`
- **WHEN** `scripts/sync-to-global.ps1` runs
- **THEN** `~/.gemini/config/plugins/ps-openspec/skills/ui-dev/SKILL.md` MUST be created/updated and `/ui-dev` MUST appear in `workflows/ps-guide.md` and `docs/SLASH_COMMANDS_GUIDE.md`.
