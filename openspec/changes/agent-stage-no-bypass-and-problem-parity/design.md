# Design: Agent Stage No-Bypass & Problem Reference Parity Gate

## 1. 四维通用性论证（Axiom 85 前置自证）
1. **情境剥离成立性（`contextStrippingProof`）**：彻底移除触发本次抽象的具体业务项目与文档排版实例后，“Agent 负责阶段被机械脚本静默绕过”与“问题型任务未对齐真实参照物即凭脚本绿灯交差”仍是所有多阶段 AI 工程工作流的共性结构缺陷。
2. **不可外部化理由（`nonExternalizableRationale`）**：工作流门禁、Agent 执行契约与 L2 自动化校验函数属于 `Ps-openspec` 治理体系自身原语（Class D），无法通过外部业务配置替代。
3. **通用不变量（`universalInvariant`）**：确立 100% 去业务化的通用控制面契约——任何 `Agent-Owned` 阶段不得由机械脚本静默代劳或代签凭证；任何带参考标准的问题/生成任务必须直读真物核验对齐。
4. **正交验证场景（`orthogonalVariants`）**：将在单元测试中覆盖至少 3 类正交场景（合法 Agent 认知介入+真物对齐、脚本代劳/伪造签名阻断、缺失参考标准真物对齐阻断）。

## 2. 技术落点
- `operating-invariants-full.md`：新增 **Axiom 86 (`AGENT_STAGE_NO_BYPASS_&_PROBLEM_REFERENCE_PARITY_AXIOM`)**。
- `GEMINI.md` & `worker.md`：精炼写入该强制约束（确保 `GEMINI.md <= 8192` bytes）。
- `workflows/ps-gate1.md`、`ps-apply.md`、`ps-verify.md`：嵌入《工作流阶段执行路由凭证表》与真物参照对齐核验要求。
- `scripts/check-problem-brainstorm.mjs`：新增 `validateAgentStageExecutionProof(proof)` 导出函数（保持既有 API 与 CLI 100% 兼容）。
