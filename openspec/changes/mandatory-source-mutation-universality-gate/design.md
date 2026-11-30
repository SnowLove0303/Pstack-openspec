# Design: Mandatory Universality Justification Before Source Mutation

## 1. 架构与控制面设计
1. **全局单入口与全 Agent 约束同步**：
   - `GEMINI.md`：在 Section 1（含 Fast-Path 与 Step 2/Step 3）以精炼条文强制规定“严禁为满足具体情境任务而改动源码强行通过；所有源码及相关内容改动（含 Fast-Path）均必须前置完成通用性论证”。严格控制增量体积，确保总字节数远低于 `8192` bytes 上限。
   - `worker.md`：在 Section 1 增加 `UNIVERSALITY_PROOF_BEFORE_MUTATION_MANDATE`，确保所有 Subagent 与 Swarm Worker 在动码前均受同等强制约束。
   - `skills/pstack-openspec/references/operating-invariants-full.md`：新增 **Axiom 85 (`MANDATORY_UNIVERSALITY_JUSTIFICATION_BEFORE_SOURCE_MUTATION_AXIOM`)**，完整定义四维通用性论证与禁止“情境凑过”的硬性边界。
2. **四维通用性论证结构**：
   - `contextStrippingProof`：剥离当前具体任务/实例/报错后，该改动在抽象问题域依然成立且必要的证明；
   - `nonExternalizableRationale`：为何不能通过外部 Schema、配置、ACL 适配层、调用方参数或上游修正解决的证明；
   - `universalInvariant`：改动确立或维护的通用不变量（零特化业务词）；
   - `orthogonalVariants`：除当前触发场景外，至少 2 个正交/无关场景的验证依据。
3. **工作流与 L2 守卫联动**：
   - `workflows/ps-gate2.md`、`workflows/ps-apply.md`、`workflows/ps-verify.md`、`workflows/ortho-audit.md`、`skills/pstack-openspec/SKILL.md`：将《源码及相关内容改动通用性论证表》嵌入立法、施工、核销与语义审计全环节。
   - `scripts/check-anti-hardcoding.mjs`：新增 `validateUniversalityJustification(proof)` 导出函数，校验四维必填字段、$\ge 2$ 正交变体数量，并拦截显式“为当前任务/样本强行凑过”的免责或绕过声明；保持既有 `scanCodeForSpecialCasing`、`validateGeneralizationEvidence`、`classifyMutationBoundary`、`scanForStaticDataEmbedding`、`auditFilesForHardcoding` 与 CLI 行为 100% 向后兼容。
   - `tests/problem-class-generalization.test.mjs`：补充 `validateUniversalityJustification` 的正反例单元测试。

## 2. 通用性论证（自举自证）
- **情境剥离成立性**：本改动并非针对某一个具体业务仓库或某一次报错，而是针对所有 AI 编程任务中“Agent 为凑过当前任务而污染通用源码”这一共性失效模式。
- **不可外部化理由**：执行约束、门禁模板与 L2 静态校验函数属于 `Ps-openspec` 自身机制原语（Class D），无法通过外部业务数据替代。
- **通用不变量**：确立“无通用性论证不得改源码”的跨场景、跨 Agent 通用门禁契约。
- **正交验证场景**：将在测试中覆盖至少 3 类正交场景（合法通用原语演进、缺失论证字段阻断、情境凑过/旁路绕过声明阻断）。
