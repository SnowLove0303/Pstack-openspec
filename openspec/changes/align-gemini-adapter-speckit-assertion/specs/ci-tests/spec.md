## ADDED Requirements

### Requirement: Gemini Adapter Test Must Accept Compact 8KB Subordination Wording
`scripts/tests/gemini-adapter.test.mjs` SHALL accept both `附属思路与子模块` and `为其 Step 0 子模块` when verifying that `GEMINI.md` declares `Spec-Kit` as subordinate to `Ps-openspec`.

#### Scenario: Compact 8KB GEMINI.md passes subordination check
- **WHEN** `GEMINI.md` states `Spec-Kit 为其 Step 0 子模块`
- **THEN** `scripts/tests/gemini-adapter.test.mjs` line 111 SHALL pass.

#### Scenario: Missing subordination clause still fails
- **WHEN** `GEMINI.md` omits both `附属思路与子模块` and `为其 Step 0 子模块`
- **THEN** `scripts/tests/gemini-adapter.test.mjs` line 111 SHALL fail with `ERR_ASSERTION`.
