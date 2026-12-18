---
name: orbitstack-pstack-openspec
description: "WorkBuddy native Ps-openspec v3.00 single-entry adapter. Routes work through pinned PStack, OpenSpec dual gates, the v3 hub skills and guards, and WorkBuddy-native tools."
---

# Ps-openspec v3.00 — WorkBuddy Host Adapter

This is the single model-visible Ps-openspec entry skill for a WorkBuddy profile. It adapts the pinned Ps-openspec v3.00 release without forking the upstream rules. PStack controls execution; OpenSpec is the only durable task record for persistent changes.

Direct user instructions and higher-priority WorkBuddy instructions take precedence. If a direct user instruction conflicts with an upstream gate, stop at the conflict and ask for a business-level ruling rather than silently overriding it.

## Installed source and paths

- Version: `3.0.0` / `V3.00`
- WorkBuddy root: `~/.workbuddy` (`$WORKBUDDY_HOME` when the host sets it)
- Hub root: `~/.workbuddy/ps-hub`
- Global rules loaded by WorkBuddy: `~/.workbuddy/rules/ps-openspec-global.md` (frontmatter `alwaysApply: true`)
- This entry skill: `~/.workbuddy/skills/orbitstack-pstack-openspec/SKILL.md`
- Toolbox index: `~/.workbuddy/ps-toolbox-index.json`
- Route registry: `~/.workbuddy/pstack-openspec-route-map.json`
- Pinned upstream PStack mirror: `~/.workbuddy/ps-hub/bundle/pstack-upstream`
- User slash workflow skills: `~/.workbuddy/skills/<command>/SKILL.md`

`node scripts/sync-to-workbuddy.mjs` (or `npm run sync:workbuddy`) installs these files. The hub contains the governance skills, 12 managed domain skills, 20 L2 guard scripts, the two helper scripts, the 23-route PStack map plus its fallback route, docs, workflows, and the immutable upstream PStack mirror.

For a project-scoped install, `install-to-harness.ps1 -SkillLocation workbuddy` (or `install-to-harness.sh <project> --skills workbuddy`) places this adapter at `<project>/.workbuddy/skills/orbitstack-pstack-openspec/`, initializes OpenSpec with `openspec init --tools codebuddy --no-animation` (writing `.codebuddy/skills/openspec-*`), and points the project `AGENTS.md` at the adapter.

## WorkBuddy host mapping — mandatory

Upstream documents were written for several hosts and still contain Antigravity/Codex wording. Apply these mappings whenever you read a hub document:

| Upstream wording | WorkBuddy meaning |
|---|---|
| `~/.gemini/ps-hub/...` or `~/.gemini/config/skills/...` | `~/.workbuddy/ps-hub/...`; for skills use the matching directory under `~/.workbuddy/ps-hub/skills/` |
| `~/.gemini/pstack-upstream/...` | `~/.workbuddy/ps-hub/bundle/pstack-upstream/...` |
| `~/.gemini/pstack-openspec-route-map.json` | `~/.workbuddy/pstack-openspec-route-map.json` |
| `~/.gemini/ps-toolbox-index.json` | `~/.workbuddy/ps-toolbox-index.json` |
| `~/.gemini/ps-toolbox/...` | `~/.workbuddy/ps-toolbox/...` (optional private toolbox; not populated by the sync) |
| stale absolute repository paths from another host | the matching file inside `~/.workbuddy/ps-hub/` if present; otherwise mark it unavailable |
| `GEMINI.md` global switch | `~/.workbuddy/rules/ps-openspec-global.md` (loaded by WorkBuddy as `alwaysApply: true`) |

WorkBuddy tools are `Skill`, `Read`, `Write`, `Edit`, `Grep`, `Glob`, `Bash`, `PowerShell`, `WebFetch`, `WebSearch`, `AskUserQuestion`, `TaskCreate`, `TaskUpdate`, `TaskList`, `TaskOutput`, `Agent`, `SendMessage`, `present_files`, plus deferred tools loaded via `ToolSearch` + `DeferExecuteTool` and the Harness's domain tools. Use this mapping:

| Upstream Antigravity/Codex name | WorkBuddy equivalent |
|---|---|
| `read_file`, `write_file`, `edit_file` | `Read`, `Write`, `Edit` |
| `grep_search`, `find_by_name`, `run_terminal_cmd` | `Grep`, `Glob`, `Bash` (Git Bash) or `PowerShell` |
| `ask_question` | `AskUserQuestion` (only for a genuine blocking decision) |
| `manage_subagents(Action='list')`, `swarm(action='status')` | no direct equivalent: check `TaskList` and existing named agents; reuse through `SendMessage` when available |
| `invoke_subagent`, `send_message` | WorkBuddy `Agent` tool (only with explicit user authorization and a lossless handoff capsule), `SendMessage` for reuse |
| `review_diff_in_vscode` / `vscode-review` | run `git diff`; when available use `code --reuse-window --diff <base> <proposed>` via `Bash`; otherwise report the tactile review as pending |
| `todo_write` / `create_goal` | WorkBuddy `TaskCreate` / `TaskUpdate` are transient UI/progress aids only — never a second durable task ledger |
| `workflow` / `skill` | WorkBuddy `Skill` tool; load deferred tools via `ToolSearch` + `DeferExecuteTool` |
| presenting deliverables | `present_files` |
| Agent Teams, Swarm, or Workflow | Use only for the scope explicitly authorized by the user and the Ps-openspec gates; normal scoped work stays with the main agent |

Never access `~/.gemini`, `~/.dsh`, or `~/.codex` to resolve this WorkBuddy hub. Never claim an Antigravity-only, Codex-only, DSH-only, or WorkBuddy-unavailable tool, model route, MCP server, or capability ran when it did not. If a step has no WorkBuddy equivalent, report the limitation and continue only with independent work. Do not edit the hub snapshot to fix host wording during a normal task; follow this mapping instead.

Project artifacts and project memory live inside the project directory (`openspec/`, `.workbuddy/memory/`, project docs); never store project deliverables only in a session or attachment directory.

## Start-of-task routing

1. **Read the task entry sources.** Read the full `~/.workbuddy/ps-hub/bundle/pstack-upstream/skills/poteto-mode/SKILL.md` before choosing a route. Consult `~/.workbuddy/ps-hub/skills/pstack-openspec/SKILL.md` and the relevant reference when the task triggers a governance rule. Read `~/.workbuddy/ps-toolbox-index.json` and load only the domain skills needed for the task from `~/.workbuddy/ps-hub/skills/`.
2. **Resolve the route.** Match the task to one of the 23 PStack playbooks in `~/.workbuddy/pstack-openspec-route-map.json` (or its one fallback, `figure-it-out`). Read the selected playbook and every leaf skill or principle it triggers. If a step is not applicable, state `skip: <objective reason>`; do not silently omit it.
3. **Use PStack inside the Ps-openspec gates.** PStack supplies the execution method; OrbitStack supplies the dual gates, transferable safeguards, and evidence rules. OpenSpec owns the durable proposal, specs, design, and tasks for persistent work.
4. **Use the hub on demand.** Load a domain skill only when its domain or trigger matches. Do not invent a temporary script when a mapped skill or guard already exists. For invocation-only work, treat the called program as read-only unless the user explicitly puts it in scope.

## Mandatory dual-gate workflow

### Pure read-only Investigation

A pure read-only question uses the PStack `Investigation` route: do not create or edit project files, do not run mutations, answer with source-backed evidence, and state uncertainty. As soon as the user asks for a plan, design, repair, or implementation, enter the dual-gate workflow and do not treat it as pure Q&A.

### Step 0 — Gate 1: requirement confirmation

- Preserve the user's complete original requirement, including every numbered item and later correction, without dropping or merging items.
- Build a 1:1 Requirement Traceability Matrix (RTM) and a proactive proposal list; expand each item into scenario/boundary, behavior, and verifiable acceptance criteria.
- For problem/error/audit-feedback tasks, also build the atomic `[ISSUE-01]..[ISSUE-K]` ledger with symptom, reproduction/anchor, causal role, and independent acceptance evidence. Merge corrections append-only; ask explicitly about any `pending_ruling` item.
- Gate 1 is strictly about "what" and acceptance. Do not include implementation details, code, or file-change plans.
- Present the full Gate 1 dossier and stop for the user's explicit confirmation before drafting OpenSpec artifacts. This exception applies only to pure read-only Investigation.

### Step 1 — Anchor and explore (read only)

- Locate the target project root. Check its `AGENTS.md` / `CODEBUDDY.md` / `.codebuddy/rules/` / `.workbuddy/skills/`, architecture facts, existing specs, protected invariant locks, build commands, and domain pipelines. Preserve existing rules; if the project lacks the L0–L4 and anti-hardcoding baseline required by Axiom 95, put that remediation into the proposed scope rather than silently editing first.
- Inspect `.harness/project-graph.json` when present; otherwise use the documented fallback (source search, call-chain tracing, git history) and say that the graph is absent.
- Match and read the route playbook; classify the problem's causal origin (`[Root Source]` / `[State Transition]` / `[Consumer Sink]`) and its class A–D boundary. Do not write business code in Explore.

### Step 2 — Gate 2: OpenSpec lawmaking and dual checklist

- Resolve `openspec context --json` in the project root. If OpenSpec is absent, initialize it there with `openspec init --tools codebuddy --no-animation` (WorkBuddy and CodeBuddy discover project skills under `.codebuddy/skills/openspec-*`; project-local WorkBuddy skills live under `.workbuddy/skills/`), then re-run `openspec context --json` and verify its returned root matches the target project.
- Use the project-scoped OpenSpec skills (`openspec-propose`, `openspec-explore`, `openspec-apply-change`, `openspec-update-change`, `openspec-sync-specs`, `openspec-archive-change`; others when surfaced by the CLI). Load them with the `Skill` tool when needed.
- Author `openspec/changes/<change-name>/proposal.md`, `specs/`, `design.md`, and `tasks.md`; run `openspec validate <change-name> --strict`. Keep one active change for the persistent work.
- Present the full proposal plus the **Proposed Scope Checklist** (with causal roles and generality proof for every source-related edit) and the **Preserved Commitments Checklist**. Use concrete positive, heterogeneous, and boundary/negative examples for any design as required by Axiom 92.
- Stop for explicit user authorization before editing business code. Do not start Step 3 without Gate 2 approval.

### Step 3 — Single-focus implementation

- Keep exactly one `[-]` task in `tasks.md`; `[ ]` and `[x]` are the other states. Each `[ISSUE-xx]` gets its own atomic task block.
- Obey the L0–L4 and Class A–D boundaries and complete the four-part universality proof before source edits. Preserve `@ANTIGRAVITY_INVARIANT_LOCK` blocks; do not add suppressions or weaken tests to force green.
- For ordinary scoped work, the main agent implements and verifies. Before delegating, consult `TaskList` and existing agents; reuse a same-role agent with `SendMessage` when appropriate. New WorkBuddy `Agent` workers require the user's explicit authorization and a complete lossless handoff capsule; give each writer an isolated branch/worktree and keep shared OpenSpec task state with the parent.
- Run the relevant tests, compiler, and lint with real exit codes. Zero warnings, zero errors. Show the real diff (`git diff`, and VS Code diff when available) before marking a task `[x]`.
- Commit each independently verified node early and atomically when Git is available.

### Step 4–5 — Mechanical audit, semantic audit, and closure

- Run the target project's own `npm run guard:*` / lint / build / tests when configured; where appropriate run the matching hub guards from `~/.workbuddy/ps-toolbox-index.json`. Read each guard's CLI options first. Pass the target root or git-diff flag only when the script supports it; a guard run against the hub snapshot is not evidence for a different project. Record the exact command, real exit code, and measured output.
- Run `openspec validate --all --strict`; close the RTM and the issue ledger item by item, with `[Measured]` evidence and no omissions. At sign-off, mark against the approved change tasks only.
- Perform a genuine semantic/adversarial review of the final artifacts. If independent blind audit is required or authorized, use a separate reviewer context; never fabricate a reviewer or its signature. If a tool or reviewer is unavailable, state the limit rather than claiming the gate passed.
- Archive the completed OpenSpec change only after validation and acceptance, following the project's OpenSpec lifecycle. Persist root causes and reusable prevention; present the post-task improvement proposal under the recursive-self-improvement protocol and let the user authorize any change to the hub or its rules.

## Evidence and reporting rules

- Label claims `[Measured]`, `[Inferred]`, or `[Guess]` / unknown when that distinction matters. A green claim names the exact command and actual exit code.
- Never fabricate a capability, file, citation, test result, subagent, approval, or human review. Missing/unknown is not false or passed.
- End every non-trivial delivery with: 1:1 RTM/issue checkoff, process-friction and incident disclosure, and a long-term prevention/escalation proposal. Explicitly invite the user's judgment on any unresolved or debatable item.
- Never store project deliverables only in a thread/session directory. If WorkBuddy attachments or UI aids are used, the durable project artifacts still belong under the target project's documented locations.

## Lossless handoff helper

The pinned helper is `~/.workbuddy/ps-hub/scripts/pstack-handoff.mjs`. Generate a capsule with `node ~/.workbuddy/ps-hub/scripts/pstack-handoff.mjs generate --change <id> --task <id> --root <project-root>`. The upstream helper recognizes a project that has either `bundle/pstack-upstream` plus `docs/pstack-openspec-route-map.json`, or `.orbitstack/pstack-upstream` plus `.orbitstack/pstack-openspec-route-map.json`, and a project adapter under one of its recognized project skill roots. If that project-local layout is absent, the helper will refuse; report the missing project-local prerequisites and initialize/materialize them only within the authorized scope. Do not pretend a capsule was created or verified when the command failed.

The receiver must acknowledge the task ID and capsule digest before editing. Verify returned paths with `verify-return`; the parent remains the only writer to shared OpenSpec state.

## Optional domain skills and external dependencies

The hub ships all 12 managed skills, including UI/UX, desktop `.exe`, diagram, reverse-engineering, fullstack planning, Tavily, and Xmind. Several optional connectors need their own tools/credentials/MCP servers (for example Tavily or Xmind credentials, or project-local `shadcn`/Tailwind/Playwright tooling). Installation copies instructions and helper files, not third-party accounts or external MCP servers. Check availability first; if an external dependency is missing, say so and use the best native WorkBuddy equivalent without claiming the external tool ran.

## Quick user-facing command map

The WorkBuddy skill registry also exposes the twelve v3 workflows as user-only slash skills (hidden from the model catalog via `disable-model-invocation: true`): `/ps-gate1`, `/ps-explore`, `/ps-gate2`, `/ps-apply`, `/ps-verify`, `/ps-guide`, `/gate1-audit`, `/mech-audit`, `/ortho-audit`, `/no-prose`, `/ui-dev`, `/ui-audit`. Type one explicitly to invoke it; otherwise state the task and this entry skill plus the global rules will route it.
