# Tasks: Axiom 97 L2 Cohesion & Coupling Guard

## `[ISSUE-01]` L2 Static Probes & CLI Wiring
- [x] Add `scanImplicitInputMutation`, `scanExportedFunctionCloning`, and `scanLayerDependencyInversion` to `scripts/check-anti-hardcoding.mjs` and wire `--check-cohesion-coupling`.

## `[ISSUE-02]` Subprocess Exit Code 1 E2E Tests & CI
- [x] Add `tests/cohesion-coupling-l2-e2e.test.mjs` and wire into `.github/workflows/ci.yml`.
- [x] Run all tests & guards, `openspec validate axiom97-l2-cohesion-coupling-guard --strict`, sync globally, and push `release/ps-openspec-v3.00`.
