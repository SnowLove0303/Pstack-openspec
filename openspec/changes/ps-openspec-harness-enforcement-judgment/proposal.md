# Proposal: Mandatory Harness-Level Enforcement Assessment for Ps-openspec Maintenance

## Why
Modifying `Ps-openspec` rules, skills, workflows, or scripts without evaluating how they actually constrain Agent behavior at runtime in Antigravity or any other Agent Harness creates **"paper rules"**—clauses written into deep reference docs that Agents never load, easily bypass under long context, or lose when switching harnesses.

## What Changes
- **Axiom 93 (`HARNESS_ENFORCEMENT_REALISM_BEFORE_RULE_CHANGE_AXIOM`)**: Add to `skills/pstack-openspec/references/operating-invariants-full.md`.
- **Maintenance Protocol Upgrade**: Upgrade `skills/pstack-openspec/references/recursive-self-improvement-protocol.md` and `skills/pstack-openspec/SKILL.md` so every `Ps-openspec` maintenance/rule change must pass the **4-Question Harness Enforcement Assessment**:
  1. **Reachability**: How is the rule guaranteed to enter the Agent's execution context in Antigravity and other harnesses (always-on hub / mandatory workflow / auto-triggered hook)?
  2. **Anti-Bypass Strength**: Beyond natural-language prose, which harder layer (`L1` / `L2` script / `Workflow` gate / `Schema`) blocks a non-compliant Agent?
  3. **Cross-Harness Parity**: Is the constraint portable across Antigravity and other harnesses (e.g., `AGENTS.md`, CLI guards, `sync-to-global`), or explicitly scoped?
  4. **Falsifiable Verification**: What test or adversarial scenario proves the Agent is actually intercepted when violating the rule?
- **L2 Guard & Tests**: Add `validateHarnessEnforcementAssessment(evidence)` in `scripts/check-problem-brainstorm.mjs` (blocking pure-prose paper rules with `HARNESS_ENFORCEMENT_UNVERIFIED_BLOCKED`) and add unit tests in `tests/harness-enforcement-assessment.test.mjs`.

## Impact
- **Positive**: Every future `Ps-openspec` maintenance change is forced to verify real runtime enforcement in Antigravity and other harnesses before shipping.
- **Compatibility**: `GEMINI.md` stays untouched within its 8192-byte limit (`8120 / 8192 bytes`); existing L2 guard contracts remain backward-compatible.
