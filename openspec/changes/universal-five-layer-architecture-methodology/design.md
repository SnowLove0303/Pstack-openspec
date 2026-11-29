# Design: Universal Five-Layer Architecture Methodology

## 1. 文档结构设计 (`universal-architecture-methodology.md`)
1. **核心哲学与通用性第一性原理**：机制与策略/数据正交、零改动替换测试、反过拟合与反过度抽象（Category 4 协议不变量白名单）。
2. **标准五层演进架构 × 轻量 DDD 融合模型（L0–L4）**：
   - **L0 规范与治理层**：宪章、OpenSpec、依赖方向 Lint、OrthoAudit/MechAudit
   - **L1 基础设施与可插拔资产层**：双轨隔离（通用 I/O 内核 vs Pluggable Schemas / Fixtures / DB）
   - **L2 通用领域核心层**：零用户数据、Pure Functional Core、Class D 原语与状态机
   - **L3 业务领域执行层**：DDD Bounded Contexts + ACL 防腐层 + Agent 标准化工作流
   - **L4 接入与交互表现层**：Web / API / CLI / MCP 薄外壳
3. **依赖方向铁律与变化吸收漏斗（Class A–D 路由）**：单向依赖图与红绿灯边界。
4. **双闭环解耦模式与目录治理范式**：纯通用闭环（L1 I/O → L2 Core → L4 Shell）与业务生产闭环（L3 + L1 Schemas → L2 Core → L3 Audit），以及按 L0–L4 分包的目录演进准则。
5. **工程闭环衔接**：Gate 2 三元分账 → Step 3 施工 → `/mech-audit` & `/ortho-audit` 审计。

## 2. 零膨胀约束
- 仅在 `skills/pstack-openspec/SKILL.md` 添加 1 行按需索引，`GEMINI.md` 不做任何修改。
