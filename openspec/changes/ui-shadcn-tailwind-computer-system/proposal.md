# Proposal: Mandatory `shadcn/ui + Tailwind CSS + Computer` UI Development & Acceptance System (`/ui-dev`)

## Why
Currently, `Ps-openspec` provides UI aesthetic and anti-slop rules (`ui-ux-design-engineering` and `/ui-audit`), but lacks:
1. A unified, end-to-end **Development + Computer Acceptance System** tailored to `shadcn/ui + Tailwind CSS` and Computer Use / Browser MCP verification (`Playwright MCP` + `Chrome DevTools MCP` + `browser` subagent).
2. A **mandatory constitutional rule** requiring Agents to use this system whenever performing UI/frontend development, preventing Agents from shipping unverified or visually/functionally broken interfaces.
3. A dedicated **`/ui-dev` slash command** so users can invoke the full 5-layer UI development & Computer acceptance workflow on demand with zero idle context overhead.

## 1:1 Requirement Traceability Matrix (RTM)
- **REQ-01**: Build a complete 5-layer `shadcn/ui + Tailwind CSS + Computer` UI development and acceptance system in `skills/ui-ux-design-engineering/SKILL.md` and `scripts/check-ui-slop.mjs` (adding Tailwind arbitrary token drift detection, Computer non-semantic interactive element detection, and `validateUiComputerAcceptanceReport()` for 5-layer acceptance evidence).
- **REQ-02**: Mandate that Agents performing UI/frontend development MUST follow this system across `GEMINI.md` (`<= 8192` bytes), `skills/pstack-openspec/references/operating-invariants-full.md`, and `docs/toolbox-index.json`.
- **REQ-03**: Add the `/ui-dev` slash command (`workflows/ui-dev.md`), register it in `workflows/ps-guide.md` and `docs/SLASH_COMMANDS_GUIDE.md`, and sync it globally via `scripts/sync-to-global.ps1` into `~/.gemini/config/plugins/ps-openspec/skills/ui-dev/SKILL.md`.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability**: Mandated in `GEMINI.md` (Single-Entry Hub `<= 8192` bytes), indexed in `docs/toolbox-index.json`, codified in `skills/pstack-openspec/references/operating-invariants-full.md`, and exposed as `/ui-dev` via `workflows/ui-dev.md` -> `~/.gemini/config/plugins/ps-openspec/skills/ui-dev/SKILL.md`.
- **Anti-Bypass**: `scripts/check-ui-slop.mjs` enforces L1/L3 static checks (`UI_TAILWIND_ARBITRARY_TOKEN_DRIFT_BLOCKED`, `UI_COMPUTER_NON_SEMANTIC_INTERACTIVE_BLOCKED`) and `validateUiComputerAcceptanceReport()` enforces fail-closed 5-layer Computer acceptance verification (`UI_COMPUTER_ACCEPTANCE_INCOMPLETE_BLOCKED`, Exit Code 1).
- **Cross-Harness**: Pure Node.js ESM L2 guard + Markdown skill/workflow parity across Antigravity (`/ui-dev`), Codex (`operating-invariants-full.md`), and CI (`npm run guard:ui-slop`).
- **Falsifiable**: `tests/ui-shadcn-computer-system.test.mjs` verifies rejection of arbitrary Tailwind token drift, non-semantic clickable `<div>` elements, and incomplete Computer acceptance reports, while passing compliant `shadcn + Tailwind` markup and complete 5-layer acceptance reports, plus validating `/ui-dev` and L1 parity.
