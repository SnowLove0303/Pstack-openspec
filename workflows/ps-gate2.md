---
description: "Ps-openspec Step 2 门禁 2：OpenSpec 规格立法、三元分账（Engine/Schema/Fixture）与双清单授权"
---

执行 `Ps-openspec` **Step 2【门禁 2：OpenSpec 规格立法门禁】**：

1. **编制四大 OpenSpec 资产（含构建方案任务，Axiom 91）**：在 `openspec/changes/<change-name>/` 下生成 `proposal.md`、`specs/`、`design.md`、`tasks.md` 并运行 `openspec validate <change-name> --strict`；凡构建方案、改造或修复任务，严禁在任何情况下绕过 Gate 1–2 直接落盘或施工。
2. **三元分账与问题四分类（Axiom 84）**：涉及数据解析、转换或拓扑构建时，在 `design.md` 显式区分 `Engine Primitives` / `Pluggable Schema` / `Sample Fixtures`，按 Class A–D 判定源码修改红绿灯边界，并约定“核心源码 `git diff == 0` 替换 Schema 跑通异构变体”的盲测验收。
3. **前置通用性论证强制门禁（Axiom 85，全 Agent 不可豁免）**：凡涉及源码及相关内容改动，必须在 `design.md` 逐项提交四维通用性论证（情境剥离成立性、不可外部化理由、通用不变量声明、$\ge 2$ 正交场景验证），严禁为满足具体情境任务强改源码；缺项直接阻断动工。
4. **双清单、举例论证与冲突业务确认（Axiom 87 / 89 / 92）**：呈报【拟变范围清单（含因果角色）】与【保持现状承诺清单】；方案说明须附带具体输入/判定/输出示例（正例、异构例、边界/反例），严禁仅给纯抽象术语；若新需求与原有逻辑存在冲突，必须从业务角度显式说明冲突点、受影响业务场景及可选方案请用户裁定；涉及人机协作上传/填参/判断节点时，在 `design.md` 同步设计 Agent 代理等价通道与同契约留痕；问题任务须为每个 `[ISSUE-xx]` 建独立原子块（禁打包）。
5. **施工硬阻断**：获用户明确批准前严禁修改业务代码。
