# Proposal: Axiom 98 — Caller Agent Identity Self-Awareness & Explicit Mechanical Handoff State Machine

## Why
In the **User → Agent → Generic Mechanical Program** collaboration workflow, mechanical programs/scripts often hit a cognitive boundary (requiring semantic judgment, contextual decision-making, or user-proxy input) and return a result asking "Agent" to act. Because existing guidelines rely on third-person natural-language hints (e.g., "requires Agent intervention"), the executing Agent frequently fails to recognize *itself* as the `Agent` / user proxy being addressed and remains trapped in a tool-loop inertia—repeatedly retrying or pushing the mechanical script.

To eliminate Agent identity confusion with the same constitutional rank as Generality (Axiom 85) and Layering (Axiom 84), **Axiom 98** elevates mechanical-to-Agent handoffs from natural-language prompts to an **explicit state-machine contract** with first-person caller-identity binding, mechanical retry locks, and spin-loop circuit breaking.

## 1:1 Requirement Traceability Matrix (RTM)
- **REQ-01**: Prevent executing Agents from failing to recognize themselves as the addressed `Agent` / user proxy when a generic mechanical program requests Agent intervention; stop blind mechanical retries.
- **REQ-02**: Upgrade mechanical-to-Agent handoff interfaces from natural-language prompts to an explicit state-machine contract (`state`, `targetActor`, `forbiddenActions`, `requiredCognitiveArtifact`) with deterministic fail-closed rejection on retry without cognitive artifact.
- **REQ-03**: Incorporate this rule as **Axiom 98** into the supreme execution principles of `Ps-openspec` (`GEMINI.md`, `operating-invariants-full.md`, `pstack-openspec/SKILL.md`, `ai-harness-openspec/SKILL.md`) with L2 guard enforcement and falsifiable tests.
- **PROPOSAL-01**: Enforce consecutive mechanical spin-loop circuit breaking (`AGENT_IDENTITY_DRIFT_SPIN_BLOCKED`) when an Agent retries a suspended mechanical step without producing the required cognitive artifact.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability**: Enforced at the always-loaded global single-entry hub (`GEMINI.md` Axiom 98, within the 8192-byte budget), synced to `~/.gemini/config/GEMINI.md` via `scripts/sync-to-global.ps1`, and mirrored in `skills/pstack-openspec/references/operating-invariants-full.md`, `skills/pstack-openspec/SKILL.md`, and `skills/ai-harness-openspec/SKILL.md`.
- **Anti-Bypass**: L2 deterministic state-machine validator `validateAgentHandoffStateMachine` in `scripts/check-problem-brainstorm.mjs` (`npm run guard:problem-brainstorm`) plus `npm run guard:single-entry-hub` (`check-single-entry-hub.mjs`); returns Exit Code 1 (`AMBIGUOUS_THIRD_PERSON_AGENT_HANDOFF_BLOCKED`, `MISSING_MECHANICAL_RETRY_LOCK_BLOCKED`, `AGENT_IDENTITY_DRIFT_SPIN_BLOCKED`) when prose-only handoffs or uncertified mechanical retries occur.
- **Cross-Harness**: Pure Node.js ESM L2 validator (`scripts/check-problem-brainstorm.mjs`) + universal `AGENTS.md` / `GEMINI.md` / `SKILL.md` constitutional parity across Antigravity, Codex, and CI (`ubuntu-latest` & `windows-latest`).
- **Falsifiable**: Unit and CLI tests in `tests/agent-handoff-state-machine.test.mjs` prove Exit Code 1 rejection on (a) third-person ambiguous prose handoffs, (b) missing `RETRY_MECHANICAL_STEP` lock, and (c) mechanical retry while `AWAITING_CALLER_COGNITIVE_ACTION` without a cognitive artifact, and Exit Code 0 on valid `CALLING_AGENT_YOU` handoff + artifact resumption.
