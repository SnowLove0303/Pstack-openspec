# Proposal: Align `gemini-adapter.test.mjs` Spec-Kit Subordinate Assertion with 8KB Single-Entry Hub

## Why
After `GEMINI.md` was compressed to stay under its 8192-byte single-entry hub budget, line 6 reads `（Spec-Kit 为其 Step 0 子模块，统领 Pstack 与 OpenSpec）` instead of the older verbose phrase `附属思路与子模块`. As a result, `scripts/tests/gemini-adapter.test.mjs:111` fails on every CI push (`ubuntu-latest` and `windows-latest`).

## What Changes
- Update `scripts/tests/gemini-adapter.test.mjs:111` regex from `/附属思路与子模块/` to `/(?:附属思路与子模块|为其 Step 0 子模块)/` so it verifies the semantic invariant (Spec-Kit is subordinate to `Ps-openspec`) without breaking on 8KB hub compression.

## Universality Proof (Axiom 85)
1. **Context-Stripping Validity**: Asserting semantic equivalence rather than an obsolete literal phrase after hub compression holds across any single-entry hub refactor.
2. **Non-Externalizability**: The outdated literal regex lives inside the test assertion itself (`scripts/tests/gemini-adapter.test.mjs:111`); externalizing or bloating `GEMINI.md` would risk exceeding the 8192-byte limit.
3. **Universal Invariant**: Constitutional tests must assert the invariant (`Spec-Kit` is a subordinate module under `Ps-openspec`), not brittle pre-compression phrasing.
4. **Orthogonal Variants**: Works both on verbose pre-compression `GEMINI.md` (`附属思路与子模块`) and compact 8KB `GEMINI.md` (`为其 Step 0 子模块`), while still failing if `Spec-Kit` subordination is removed.

## Harness Enforcement Assessment (Axiom 93)
- **Reachability**: Executed automatically on every CI run (`node --test scripts/tests/gemini-adapter.test.mjs`).
- **Anti-Bypass**: GitHub Actions `guards-and-tests` (`ubuntu-latest` + `windows-latest`) exits `1` on any mismatch.
- **Cross-Harness**: Runs identically on Linux and Windows Node.js runners.
- **Falsifiable Verification**: Fails with `ERR_ASSERTION` if `GEMINI.md` removes the Spec-Kit subordination clause; passes once aligned.
