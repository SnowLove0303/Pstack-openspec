# Proposal: Mandatory Universality Justification Before Source Mutation

## 背景与动机
当前 `Ps-openspec` v3.00 虽然已具备 `Axiom 78`、`Axiom 84` 与 `check-anti-hardcoding.mjs`，能够拦截显式特指字面量硬编码与静态数据表内嵌，但在实际执行中仍存在以下系统性缺口：
1. **隐式情境过拟合未受前置阻断**：Agent 仍可能在不写具体字面量 ID 的情况下，通过放宽通用校验、修改共享默认行为、增加隐蔽旁路开关等方式，为了“让当前具体情境任务强行通过”而改动源码。
2. **Fast-Path 与非解析类任务存在绕过面**：当前三元分账主要约束数据解析/转换/拓扑类任务，且 Fast-Path 允许简化 Gate 1–2，容易被用作跳过通用性论证的逃生通道。
3. **缺少全 Agent 强制的通用性自证标准**：尚未将“所有源码及相关内容改动必须先详细证明符合通用性原则”列为所有 Agent（主 Agent、Subagent、Swarm、Fast-Path 及跨 Harness 入口）的不可豁免强制项。

## 目标
1. **确立全 Agent 强制铁律（Axiom 85）**：明确禁止任何 Agent 为满足具体情境任务而改动源码及相关内容强行通过；所有源码及相关内容的改动（含 Fast-Path）均必须前置完成结构化**通用性论证**。
2. **固化四维通用性论证标准**：要求每处源码及相关内容改动必须详细证明：① 情境剥离成立性（`contextStrippingProof`）；② 不可外部化理由（`nonExternalizableRationale`）；③ 通用不变量与零特化措辞（`universalInvariant`）；④ 至少 2 个正交/无关场景验证（`orthogonalVariants`）。
3. **全链路门禁与 L2 守卫闭环**：同步更新 `GEMINI.md`（保持 `<= 8192` bytes）、`worker.md`、`operating-invariants-full.md`、`workflows/ps-gate2.md`、`workflows/ps-apply.md`、`workflows/ps-verify.md`、`workflows/ortho-audit.md` 与 `scripts/check-anti-hardcoding.mjs`，并补充单元测试与全局同步。

## 影响范围
- `GEMINI.md`
- `worker.md`
- `skills/pstack-openspec/references/operating-invariants-full.md`
- `skills/pstack-openspec/SKILL.md`
- `workflows/ps-gate2.md`、`workflows/ps-apply.md`、`workflows/ps-verify.md`、`workflows/ortho-audit.md`
- `scripts/check-anti-hardcoding.mjs`
- `tests/problem-class-generalization.test.mjs`
- 保持现状承诺：保持 `check-single-entry-hub.mjs`（`GEMINI.md <= 8192` bytes）及现有全部 L2 守卫与单元测试 100% 通过；`check-anti-hardcoding.mjs` 既有导出与 CLI 参数保持 100% 向后兼容。
