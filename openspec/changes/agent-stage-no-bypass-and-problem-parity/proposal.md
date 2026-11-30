# Proposal: Agent Stage No-Bypass & Problem Reference Parity Gate

## 背景与动机
从实际多轮执行记录中暴露出两类反复出现的系统性失效模式：
1. **工作流 Agent 负责阶段被机械脚本静默绕过**：当工作流明确规定某阶段须由 Agent 认知处理时，Agent 仍倾向于直接调用一键端到端机械脚本（依赖脚本默认回退/未分类结果直出）并凭脚本退出码 0 交差，跳过真实的 Agent 认知审校与策略查库。
2. **问题型任务跳过原子台账与真物参照对齐**：当用户指出产物缺陷或提供参考标准物时，Agent 容易跳过 `[ISSUE-01]..[ISSUE-K]` 原子台账核销，且仅凭机械脚本自检而不亲自对照参考标准物逐项核验最终真实产物。

## 目标
1. **新增 Axiom 86 (`AGENT_STAGE_NO_BYPASS_&_PROBLEM_REFERENCE_PARITY_AXIOM`)**：
   - `AGENT_STAGE_NO_MECHANICAL_BYPASS_MANDATE`：工作流中声明由 Agent 认知处理的阶段，严禁以机械脚本默认回退绕过；下游消费必须校验真实 Agent 认知介入凭证（禁止脚本代签），缺失凭证即 Fail-Closed 硬阻断。
   - `PROBLEM_TASK_MANDATORY_LEDGER_&_REFERENCE_PARITY_GATE`：任何缺陷反馈/返工要求必入 `[ISSUE-xx]` 原子台账；存在参考标准物时，禁止仅凭脚本退出码 0 放行，必须直读最终真实产物并与参考标准逐项比对。
   - `WORKFLOW_COGNITIVE_NODE_EXECUTION_PROOF`：交付时必须附带《工作流阶段执行路由凭证表》，逐阶段明示实际读取的策略锚点与认知修正项。
2. **全链路落地与 L2 守卫增强**：同步更新 `GEMINI.md`（保持 `<= 8192` bytes）、`worker.md`、`operating-invariants-full.md`、`workflows/ps-gate1.md`、`workflows/ps-apply.md`、`workflows/ps-verify.md`，并在 `scripts/check-problem-brainstorm.mjs` 新增 `validateAgentStageExecutionProof` L2 校验函数及单元测试。

## 影响范围
- `GEMINI.md`、`worker.md`
- `skills/pstack-openspec/references/operating-invariants-full.md`、`skills/pstack-openspec/SKILL.md`
- `workflows/ps-gate1.md`、`workflows/ps-apply.md`、`workflows/ps-verify.md`
- `scripts/check-problem-brainstorm.mjs`、`tests/`
- 保持现状承诺：`GEMINI.md` 严格保持 `<= 8192` bytes；`check-problem-brainstorm.mjs` 既有导出与 CLI 100% 向后兼容；现有全套 L2 守卫与单元测试 100% 通过。
