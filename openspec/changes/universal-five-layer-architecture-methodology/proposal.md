# Proposal: Universal Five-Layer Architecture Methodology (`universal-five-layer-architecture-methodology`)

## 背景与动机
`Ps-openspec` 已具备双门禁流程（Step 0–5）、五层信任防御金字塔、通用性公理（Axiom 27 / 34 / 35 / 78 / 84）以及 `OrthoAudit` / `MechAudit` / `/ui-audit` 审计体系，但缺少一篇**统领标准开发体系的系统性架构方法论论述**，将“通用性原则”、“轻量 DDD（限界上下文 + ACL 防腐层）”与“L0–L4 五层演进架构”融为一体，指导新建项目分层、老仓重构与 AI 施工边界判定。

## 目标
1. 在 `skills/pstack-openspec/references/universal-architecture-methodology.md` 撰写完整的《基于通用性的标准开发体系架构方法论》（100% 领域中立纯工程语言，无具体项目专有名词泄漏）。
2. 在 `skills/pstack-openspec/SKILL.md` 中建立按需索引入口，与 OpenSpec Gate 2 三元分账、`OrthoAudit` 及 `MechAudit` 形成闭环。
3. 保持 `GEMINI.md` 0 字节增量，并通过全套 L2 守卫、`sync-to-global` 同步及远程推送。

## 影响范围
- 新增：`skills/pstack-openspec/references/universal-architecture-methodology.md`
- 修改：`skills/pstack-openspec/SKILL.md`
- 保持现状：`GEMINI.md` 严格 0 字节增量；所有既有 L2 守卫与单元测试 100% 通过。
