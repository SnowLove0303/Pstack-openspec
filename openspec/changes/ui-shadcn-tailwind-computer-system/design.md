# Design: `shadcn/ui + Tailwind CSS + Computer` UI System

## Tri-Account Separation (Engine / Schema / Fixture)
- **L2 Engine (`scripts/check-ui-slop.mjs`)**:
  - Extend `checkUiContent()` with generic regex checks for:
    - `UI_TAILWIND_ARBITRARY_TOKEN_DRIFT_BLOCKED`: Tailwind arbitrary pixel/color values (`(?:p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|w|h|text|bg|border)-\[(?:\d+px|#[0-9a-fA-F]{3,8})\]`) in frontend files.
    - `UI_COMPUTER_NON_SEMANTIC_INTERACTIVE_BLOCKED`: `<div\b` or `<span\b` with `onClick` / `@click` lacking `role=` attribute, breaking Accessibility Tree & Computer Use locators.
  - Export `validateUiComputerAcceptanceReport(report)` to validate all 5 acceptance layers (`staticContract`, `componentIsolation`, `accessibilityTree`, `visualRegression`, `computerRuntime`) fail-closed, and support `--acceptance-report <path>` CLI mode.
- **L1 Schema & Governance**:
  - `skills/ui-ux-design-engineering/SKILL.md`: Add Section 8 codifying the `shadcn/ui + Tailwind CSS + Computer` development & 5-layer acceptance protocol.
  - `GEMINI.md`: Add concise mandatory UI rule within the 8KB budget (`<= 8192` bytes).
  - `skills/pstack-openspec/references/operating-invariants-full.md`: Add full `UI_SHADCN_TAILWIND_COMPUTER_MANDATORY_PROTOCOL`.
  - `docs/toolbox-index.json`: Enrich `ui-ux-design-engineering` triggers (`shadcn`, `tailwind`, `computer`, `playwright`, `ui-dev`).
  - `workflows/ui-dev.md`, `workflows/ps-guide.md`, `docs/SLASH_COMMANDS_GUIDE.md`: Add and document `/ui-dev`.
- **Fixture & Verification (`tests/ui-shadcn-computer-system.test.mjs`)**:
  - Unit + E2E + L1 parity tests covering positive/negative UI markup, 5-layer Computer acceptance reports, `/ui-dev` workflow existence, and `GEMINI.md` / `operating-invariants-full.md` parity.
