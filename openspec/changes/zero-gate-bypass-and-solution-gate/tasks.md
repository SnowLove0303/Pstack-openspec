# Tasks: zero-gate-bypass-and-solution-gate

- [x] 1. 创建 OpenSpec 变更资产并完成四维通用性论证。
- [x] 2. 在 `operating-invariants-full.md` 新增 Axiom 91，并同步至 `GEMINI.md`（保持 `<= 8192` bytes）、`worker.md`、`workflows/ps-gate1.md` 与 `workflows/ps-gate2.md`。
- [x] 3. 在 `scripts/check-problem-brainstorm.mjs` 新增 `validateZeroGateBypass` 并在 `tests/agent-stage-no-bypass.test.mjs` 补充单测。
- [x] 4. 运行全套 L2 守卫、`openspec validate`、单元测试，同步至全局 `~/.gemini/` 并推送至 `release/ps-openspec-v3.00`。
