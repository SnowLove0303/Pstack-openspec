# Tasks: Align `gemini-adapter.test.mjs:111`

## `[ISSUE-01]` Fix Stale Literal Regex in `scripts/tests/gemini-adapter.test.mjs:111`
- [x] Update line 111 regex to `/(?:附属思路与子模块|为其 Step 0 子模块)/`.
- [x] Run full CI test & guard suite locally, `openspec validate align-gemini-adapter-speckit-assertion --strict`, commit, push, and verify GitHub Actions CI passes green.
