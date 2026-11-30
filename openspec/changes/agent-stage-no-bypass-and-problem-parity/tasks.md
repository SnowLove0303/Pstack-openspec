# Tasks: agent-stage-no-bypass-and-problem-parity

- [x] 1. 在 `skills/pstack-openspec/references/operating-invariants-full.md` 新增 Axiom 86（Agent 阶段防机械绕过、问题任务原子台账与真物参照对齐、工作流认知节点执行凭证）。
- [x] 2. 在 `GEMINI.md`（保持 `<= 8192` bytes）与 `worker.md` 同步该强制约束，确保主 Agent 与所有 Subagent/Swarm 均不可绕过。
- [x] 3. 更新 `workflows/ps-gate1.md`、`workflows/ps-apply.md`、`workflows/ps-verify.md`，强制问题反馈入台账、禁止机械代劳认知阶段、要求直读真物对照参考标准。
- [x] 4. 在 `scripts/check-problem-brainstorm.mjs` 新增 `validateAgentStageExecutionProof` L2 校验函数（保持既有 API 向后兼容），并在测试套件补充正反例单元测试。
- [x] 5. 运行全套 L2 守卫（`guard:problem-brainstorm`、`guard:single-entry-hub`、`guard:unslop`、`guard:neutrality`、`guard:privacy`、`guard:anti-hardcoding`）与单元测试，确保全部退出码 0。
- [x] 6. 执行 `scripts/sync-to-global.ps1` 同步至本机 Antigravity 全局 `~/.gemini/`，并提交推送至 `release/ps-openspec-v3.00`。
