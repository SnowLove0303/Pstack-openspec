---
description: "Ps-openspec Step 1 底座感知：纯只读探查调用链、匹配 Playbook 路由并溯源至 Origin Producer"
---

执行 `Ps-openspec` **Step 1【底座感知 (Explore)】**：

1. **纯只读探查与项目 `AGENTS.md` 核验（Axiom 95）**：只读检索目标模块、调用拓扑、`.harness/project-graph.json`（若存在）及项目根目录 `AGENTS.md`（兼容查 `Agent.md`），确认其是否已写死 **L0–L4 分层 + Class A–D + 防硬编码红线**；**严禁修改任何业务代码**。
2. **剧本锚定与通用性门禁读取**：查询 `~/.gemini/pstack-openspec-route-map.json` 匹配对应 Playbook，并读取该剧本绑定的 `generalityGate` 约束。
3. **因果溯源与 Class A–D 预判**：按合法/非法状态二分法逆向穿透至 `[Root Source]`（Origin Producer），禁止将末端 `[Consumer Sink]` 当成根因；同步预判问题归属（Class A/B 停 L1 Schema、Class C 停 L3 ACL、仅 Class D 准入 L2 Core）。
4. **输出**：只输出拓扑分析、剧本路径、`generalityGate` 约束、Class A–D 预判与关键风险点。
