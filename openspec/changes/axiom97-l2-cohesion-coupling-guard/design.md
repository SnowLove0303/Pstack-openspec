# Design: Axiom 97 L2 Cohesion & Coupling Guard

1. Add `scanImplicitInputMutation`, `scanExportedFunctionCloning`, and `scanLayerDependencyInversion` to `scripts/check-anti-hardcoding.mjs`.
2. Wire `scanImplicitInputMutation` & `scanLayerDependencyInversion` into `auditFilesForHardcoding`, and add `--check-cohesion-coupling [dir]` CLI mode running all three checks across a target directory.
3. Add `tests/cohesion-coupling-l2-e2e.test.mjs` with `spawnSync` subprocess tests and wire into `.github/workflows/ci.yml`.
