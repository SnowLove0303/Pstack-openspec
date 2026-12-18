# Design: WorkBuddy Native Adapter and Global Single-Entry Hub Sync

## 1. Goal and data flow

WorkBuddy reads two native surfaces:

- `~/.workbuddy/rules/*.md` for always-on user rules (`alwaysApply: true` loads the full rule every conversation; single-file cap is 40,000 characters).
- `~/.workbuddy/skills/<name>/SKILL.md` for the user skill catalog; skills with `disable-model-invocation: true` are user-invocable slash commands hidden from the model catalog.

`syncAllToWorkbuddy(targetRoot)` treats the repository as a read-only source. It writes generated WorkBuddy-facing files only below `targetRoot` (default `WORKBUDDY_HOME` or `~/.workbuddy`):

```text
targetRoot/
  rules/ps-openspec-global.md             generated always-on global switch (alwaysApply: true)
  ps-toolbox-index.json                   WorkBuddy-path toolbox index (all 20 guards + 2 helpers)
  pstack-openspec-route-map.json          pinned route registry copy
  skills/orbitstack-pstack-openspec/      sole model-visible entry adapter
  skills/<workflow>/SKILL.md              12 user-only, model-hidden workflow skills
  ps-hub/skills/                          12 managed on-demand skills
  ps-hub/scripts/                         guards, helpers, sync scripts, and governance corpus reader
  ps-hub/docs/                            references and registries
  ps-hub/workflows/                       workflow sources
  ps-hub/bundle/pstack-upstream/          immutable pinned PStack mirror
  ps-hub/GEMINI.md                        upstream compact switch copy
  ps-hub/worker.md                        worker constitution
```

Repeated syncs compare content and converge to zero updates. The sync never writes `.gemini`, `.codex`, or `.dsh`.

## 2. Host mapping at the boundary

The only WorkBuddy-specific translation lives in `orbitstack-workbuddy/` and `scripts/sync-to-workbuddy.mjs`:

- `~/.gemini/ps-hub` -> `~/.workbuddy/ps-hub`
- `~/.gemini/pstack-openspec-route-map.json` -> `~/.workbuddy/pstack-openspec-route-map.json`
- `~/.gemini/ps-toolbox-index.json` -> `~/.workbuddy/ps-toolbox-index.json`
- `GEMINI.md` global switch -> `~/.workbuddy/rules/ps-openspec-global.md` with `alwaysApply: true`
- `manage_subagents` / `swarm` -> `TaskList` + existing-agent `SendMessage` reuse; new `Agent` requires explicit approval
- `review_diff_in_vscode` -> `git diff` or `code --reuse-window --diff`; otherwise report the limit
- OpenSpec project initialization -> `openspec init --tools codebuddy --no-animation` (`.codebuddy/skills/openspec-*`)

The generated global rule starts from upstream `GEMINI.md`, rewrites only legacy paths, tool names, and model-alias wording, prefixes `alwaysApply: true` frontmatter, and adds a WorkBuddy host-mapping banner. The upstream `GEMINI.md` stays under its 8 KiB guard and is not modified.

## 3. Project installer path

`workbuddy` is added to both installer skill-location sets. It maps to `.workbuddy/skills`, installs `orbitstack-workbuddy`, and uses OpenSpec `--tools codebuddy`. Because OpenSpec writes its skills under `.codebuddy/skills`, the installers check that separate directory for `openspec-*` when the selected location is `workbuddy`; `all` includes both `.workbuddy/skills` and the `.codebuddy/skills` OpenSpec check. Existing project instructions are preserved; for `workbuddy`, `AGENTS.md` is the rules target.

## 4. Examples

- **Positive global sync.** Run `node scripts/sync-to-workbuddy.mjs`. `~/.workbuddy/rules/ps-openspec-global.md`, `~/.workbuddy/skills/orbitstack-pstack-openspec/SKILL.md`, 12 hidden workflow skills, and the hub exist. A second run returns zero updates.
- **Project install.** Run `install-to-harness.ps1 -SkillLocation workbuddy -TargetDir <project>`. `.workbuddy/skills/orbitstack-pstack-openspec/SKILL.md`, `.codebuddy/skills/openspec-*`, `.orbitstack/pstack-upstream`, and the `AGENTS.md` pointer exist.
- **Heterogeneous host.** Existing `gemini`, `dsh`, and `agents` installs still place their adapters in the same directories and use the same OpenSpec tools as before.
- **Boundary/negative.** Deleting the `GEMINI.md` title or reuse rule makes the sync throw; a workflow without frontmatter throws; a toolbox path missing from the target root fails the sync test; syncing to a fresh temp root never creates `.gemini`, `.dsh`, or `.codex`.

## 5. Layering and universality proof (Axiom 84/85)

- **L0**: unchanged 8 KiB entry limit, 23-route/1-fallback registry invariant, and `OpenSpec tasks.md` as sole durable task state.
- **L1**: WorkBuddy definitions and documentation live in `orbitstack-workbuddy/SKILL.md`, manifest, README, and onboarding.
- **L2**: the shared engine scripts and guards are unchanged; `sync-to-workbuddy.mjs` reuses `syncDirectory` / `syncFile` from `sync-to-global.mjs` without altering them.
- **L3**: `sync-to-workbuddy.mjs` and the installers are host-specific boundary adapters; no WorkBuddy literal leaks into generic PStack or guard scripts.
- **L4**: workflow outputs are skill skeletons; WorkBuddy path/tool translation stays in the adapter/header.

Four-dimensional universality proof:

1. Context stripping: path/tool mapping derives only from documented WorkBuddy roots and tool set; no project or user identifier is embedded.
2. Non-externalizable: the mapping is consumed by the WorkBuddy agent at load time; legacy `~/.gemini` paths cannot be fixed by project config.
3. Universal invariant: the hub remains one entry plus linked details; every existing guard assertion stays active.
4. Orthogonal verification: WorkBuddy sync idempotence, WorkBuddy project install, DSH/Antigravity installer regressions, and invalid-source rejection tests.

## 6. Risks and safeguards

- WorkBuddy global rules are loaded by file frontmatter; the generated rule must keep `alwaysApply: true` and stay under the 40,000-character cap. Tests assert both.
- Do not overwrite unrelated user rules: the sync writes only `rules/ps-openspec-global.md` and WorkBuddy skill directories it owns.
- Do not weaken assertions: builder tests require explicit throws on malformed sources; CI runs both new suites next to existing adapter suites.
- Keep Node 20.19 compatibility: ESM built-ins only, no new npm dependencies.
