# Specification: Universal Five-Layer Architecture Methodology

## ADDED Requirements

### Requirement: 基于通用性的五层演进与轻量 DDD 融合方法论
系统 SHALL 在 `skills/pstack-openspec/references/universal-architecture-methodology.md` 中提供完整的标准开发体系架构方法论论述，覆盖：
1. 通用性第一性原理（机制与数据正交、零改动替换检验、Class A–D 问题分类）；
2. L0–L4 五层演进架构职责、DDD 限界上下文与 ACL 防腐层定位；
3. L1 双轨物理隔离（通用 I/O 内核 vs 可插拔 Schema/数据资产）与 L2 零用户数据铁律；
4. 单向依赖规则（禁止 `L2 -> L3/L4` 与 `L2 -> L1(业务/用户资产)`）、双闭环解耦模式及目录治理规范；
5. 与 OpenSpec Gate 2 三元分账、`OrthoAudit`、`MechAudit` 的衔接闭环。

#### Scenario: 架构方法论保持 100% 领域中立纯工程表达
- **WHEN** 运行 `guard:neutrality`、`guard:anti-hardcoding` 与 `guard:privacy`
- **THEN** 新增方法论文档与索引修改 SHALL 不含任何具体业务项目专有名词或密钥路径，全部检查退出码为 0。

### Requirement: 单入口 Hub 零膨胀与自动同步
- `skills/pstack-openspec/SKILL.md` SHALL 建立指向 `references/universal-architecture-methodology.md` 的按需索引。
- `GEMINI.md` MUST 保持 0 字节增量，且 `scripts/sync-to-global.ps1` SHALL 自动将该参考文档同步至 `~/.gemini/ps-hub/skills/pstack-openspec/references/`。

#### Scenario: 同步后全局 Hub 包含新方法论文档
- **WHEN** 执行 `scripts/sync-to-global.ps1`
- **THEN** `C:\Users\52882\.gemini\ps-hub\skills\pstack-openspec\references\universal-architecture-methodology.md` SHALL 同步到位且 `guard:single-entry-hub` 通过。
