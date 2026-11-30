# Tasks: workflow-error-hard-stop-universal-gate

- [x] 1. 创建 OpenSpec 变更资产并完成四维通用性论证。
- [x] 2. 在 `operating-invariants-full.md` 新增 Axiom 90，并同步至 `GEMINI.md`（保持 `<= 8192` bytes）、`worker.md` 与 `workflows/ps-apply.md`。
- [x] 3. 在 `scripts/check-anti-hardcoding.mjs` 新增 `validateWorkflowErrorMutationGate` 并在 `tests/problem-class-generalization.test.mjs` 补充单测。
- [x] 4. 运行全套 L2 守卫、`openspec validate`、单元测试，同步至全局 `~/.gemini/` 并推送至 `release/ps-openspec-v3.00`。
