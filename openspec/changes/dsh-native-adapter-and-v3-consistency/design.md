# Design: DeepSeek Harness Native Adapter and v3.00 Consistency

## 1. Goal and data flow

DSH reads two native surfaces:

- `~/.dsh/AGENTS.md` for always-on user-global guidance.
- `~/.dsh/skills/<name>/SKILL.md` for the model-visible catalog and user-only slash workflows.

`syncAllToDsh(targetRoot)` treats the repository as read-only source. It writes generated DSH-facing files only below `targetRoot` (default `DSH_HOME` or `~/.dsh`):

```text
targetRoot/
  AGENTS.md                              generated DSH global switch
  ps-toolbox-index.json                  DSH-path toolbox index (all 20 guards + 2 helpers)
  pstack-openspec-route-map.json         pinned route registry copy
  skills/orbitstack-pstack-openspec/     sole model-visible entry adapter
  skills/<workflow>/SKILL.md             12 user-only, model-hidden workflow skills
  ps-hub/skills/                         12 managed on-demand skills
  ps-hub/scripts/                        guards, helpers, and governance corpus reader
  ps-hub/docs/                           references and registries
  ps-hub/workflows/                      workflow sources
  ps-hub/bundle/pstack-upstream/         immutable Pinned PStack mirror
  ps-hub/GEMINI.md                       upstream compact switch copy
  ps-hub/worker.md                       worker constitution
```

Repeated syncs compare content and converge to zero updates. The sync never writes `.gemini` or `.codex`.

## 2. Host mapping at the boundary

The only host-specific translation lives in `orbitstack-dsh/` and `scripts/sync-to-dsh.mjs`:

- `~/.gemini/ps-hub` -> `~/.dsh/ps-hub`
- `~/.gemini/pstack-openspec-route-map.json` -> `~/.dsh/pstack-openspec-route-map.json`
- `~/.gemini/ps-toolbox-index.json` -> `~/.dsh/ps-toolbox-index.json`
- `manage_subagents` / `swarm` -> `list_agents` / `send_message`; new agents require explicit approval
- `review_diff_in_vscode` -> `git diff` or `code --reuse-window --diff`; otherwise report the limit
- OpenSpec project initialization -> `openspec init --tools agents --no-animation`

The generated `~/.dsh/AGENTS.md` starts from upstream `GEMINI.md`, rewrites only legacy paths and incompatible tool names, then adds a DSH host-mapping banner. The upstream `GEMINI.md` stays under its 8 KiB guard.

## 3. Project installer path

`dsh` is added to both installer skill-location sets. It maps to `.dsh/skills`, installs `orbitstack-dsh`, and uses OpenSpec `--tools agents`. Because OpenSpec writes its skills under `.agents/skills`, the installers check that separate directory for `openspec-*` when the selected location is `dsh`. DSH scans both `.dsh/skills` and `.agents/skills`. Existing project instructions are preserved; for `dsh`, `AGENTS.md` is the rules target.

`all` also includes DSH. The existing single rules-file target remains compatible for Gemini; DSH still discovers its adapter from the skill catalog.

## 4. Governance corpus instead of legacy bloat

`scripts/governance-corpus.mjs` defines the linked v3.00 detail corpus:

1. `GEMINI.md` (always-on entry)
2. `skills/pstack-openspec/SKILL.md`
3. `skills/pstack-openspec/references/operating-invariants-full.md`
4. `skills/ai-harness-openspec/SKILL.md`

Guards and tests that previously read only `GEMINI.md` for Axioms 17-28 now read this corpus. No token is removed from the checks; the assertion target changes from one growing file to the entry plus its linked detailed governance files. `guard:single-entry-hub` continues to enforce the 8 KiB entry cap and every toolbox path.

Obsolete labels such as `通用深度审计体系与六大高强制性防线`, `两阶双轨通用深度审计体系`, `Step 1 优先运行`, and `1:1 双向核销清算表` are replaced by current v3.00 terms present in the hub corpus (`通用深度审计六阶高强制性防御公理`, `两阶双轨深度审计公理`, `第一步机械审计`, `第二步认知审计`, `1:1 逐条双向物理核销清算表`).

## 5. Examples

- **Positive DSH install.** Run `node scripts/sync-to-dsh.mjs`. `~/.dsh/AGENTS.md`, one model-visible entry skill, 12 hidden workflow skills, and the hub exist. A second run returns zero updates.
- **Project install.** Run `install-to-harness.ps1 -SkillLocation dsh -TargetDir <project>`. `.dsh/skills/orbitstack-pstack-openspec/SKILL.md`, `.agents/skills/openspec-*`, `.orbitstack/pstack-upstream`, and the `AGENTS.md` pointer exist.
- **Heterogeneous host.** Existing `gemini` and `agents` installs still place their adapters in the same directories and use the same OpenSpec tools as before.
- **Boundary/negative.** A guard searching for Axiom 82 in `GEMINI.md` alone fails, but the corpus reports the axiom in the linked hub details. Deleting a token from every corpus file still makes the guard fail. Syncing to a fresh temp root never writes to the user's actual `~/.dsh` or `~/.gemini`.

## 6. Layering and universality proof (Axiom 84/85)

- **L0**: unchanged 8 KiB entry limit, 23-route/1-fallback registry invariant, `OpenSpec tasks.md` as sole durable task state.
- **L1**: DSH definitions and static host mapping live in `orbitstack-dsh/SKILL.md`, manifest, README, onboarding, and toolbox metadata.
- **L2**: `governance-corpus.mjs` is a generic read helper with no business literals; the three guards use it for earlier Axiom families without host-specific branching. `sync-to-global.mjs` only gains named exports so the DSH L3 script reuses its sync primitives.
- **L3**: `sync-to-dsh.mjs` and installers are host-specific boundary adapters. No DSH-specific rule leaks into the generic PStack engine.
- **L4**: workflow outputs are skill skeletons; DSH path/tool translation stays in the adapter/header.

Four-dimensional proof:

1. Context stripping: path/tool mapping is derived only from DSH's documented roots and tools; no project or user identifier is embedded.
2. Non-externalizable: the mapping is consumed by the DSH agent at load time; old host-only paths cannot be fixed by a project config.
3. Universal invariant: entry plus linked details remains the one governance corpus; every existing token assertion stays active.
4. Orthogonal verification: DSH global sync idempotence, DSH project install, legacy gemini install regression, and guards with missing/present token mutations.

## 7. Risks and safeguards

- Do not overwrite user-global `~/.dsh/AGENTS.md` silently; sync only writes managed content and reports counts. Existing custom edits to generated files are overwritten by design, as with `sync-to-global`.
- Do not weaken assertions. Missing corpus files throw; all legacy tokens remain in checks. CI runs the previously failing guards and strict OpenSpec validation.
- Keep Node 20.19 compatibility: use ESM built-ins only, no new npm dependencies.
