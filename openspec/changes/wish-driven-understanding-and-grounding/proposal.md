# Proposal: Wish-Driven Requirement Understanding & Anti-Wishful-Prose Grounding

## Why
Poteto's "wishful thinking" engineering insights have two complementary sides:
1. **Wish-Driven Requirement Understanding (Frontend)**: When a user expresses a high-level "wish", the Agent must understand not only the literal words, but also the unspoken expectations (`implicitExpectations`), define the ideal abstract interfaces/primitives first (`assumedInterfaces`, SICP-style wishful thinking), and anchor every wish to concrete `executableVerifiers`.
2. **Anti-Wishful-Prose Grounding (Backend Implementation)**: Writing passive reminders like "please remember to test" or "be careful with edge cases" in Markdown without executable enforcement is "wishful thinking in Markdown". Such prose must be detected and sunk into code, types, L2 guards, or tests.

## 1:1 Requirement Traceability Matrix (RTM)
- **REQ-01**: Implement `scanWishfulProseRules(markdownText)` in `scripts/check-pstack-sync.mjs` to detect ungrounded imperative wishful-prose rules (`WISHFUL_PROSE_RULE_DETECTED`, Exit Code 1) and integrate it with `workflows/no-prose.md`.
- **REQ-02**: Implement `validateWishUnderstanding(wishRecord)` in `scripts/check-pstack-sync.mjs` enforcing `rawWish`, `implicitExpectations`, `assumedInterfaces`, and `executableVerifiers` (`WISH_UNDERSTANDING_INCOMPLETE_BLOCKED`, Exit Code 1), and register `wish-driven-understanding` in `docs/pstack-openspec-route-map.json` and `operating-invariants-full.md`.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability**: Registered in `docs/pstack-openspec-route-map.json` (`companionSkills`), `workflows/no-prose.md`, and `operating-invariants-full.md`, synced via `scripts/sync-to-global.ps1`.
- **Anti-Bypass**: L2 deterministic functions `validateWishUnderstanding` and `scanWishfulProseRules` in `scripts/check-pstack-sync.mjs` return Exit Code 1 on incomplete wish understanding or ungrounded wishful-prose rules.
- **Cross-Harness**: Pure Node.js ESM L2 guards + route-map + Markdown workflow across Antigravity, Codex, and CI.
- **Falsifiable**: `tests/wish-driven-understanding-and-grounding.test.mjs` proves Exit Code 1 rejection on incomplete wish records and ungrounded imperative prose, and Exit Code 0 on grounded rules and complete wish-understanding records.
