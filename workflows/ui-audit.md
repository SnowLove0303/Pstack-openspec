---
description: "UI 审计：触发 Agent 对指定界面、组件或改动执行少字原则、distill 去冗提纯与 AI-Slop 审查"
---

执行 **UI 审计（重点治理过多说明内容与 AI-Slop）**：

1. **按需加载规范**：读取 `~/.gemini/ps-hub/skills/ui-ux-design-engineering/SKILL.md`（重点参照第一、六、七节：`RADICAL_TEXT_ECONOMY_AXIOM`、`Shape -> Distill -> Polish` 与三模式密度预算）。
2. **锁定用户指定审计对象**：定位用户指定的页面、组件文件、目录或 `git diff` 变动前端文件（`.tsx`/`.jsx`/`.vue`/`.svelte`/`.html`/`.css`）。
3. **重点审查“过多说明内容”（P0 优先级）**：
   - **零废话卡片**：操作台与功能卡片是否只保留【标题 + 核心指标/状态 + 动作入口】，有无多余功能简介副标题或超过 2 行的解释性正文；
   - **微文案长度**：按钮与操作标签是否控制在 1~3 词/字；表单是否常驻两行以上字段用途解释；
   - **套话与冗余装饰**：是否出现“用于对...进行集中配置/管理...”类套话、Eyebrow/Kicker 眉标、嵌套卡片、冗余装饰序号或超出模式预算的 Badge（`operate<=3` / `read<=2` / `persuade<=4`）；次要说明是否已通过 Tooltip/折叠区/抽屉渐进式披露。
4. **工艺底线与辅助机检**：核查五态完备性（Default/Hover/Focus-Visible/Active/Disabled）、WCAG 2.2 AA 对比度与 `tabular-nums`；若适用可辅以 `npm run guard:ui-slop`（`~/.gemini/ps-hub/scripts/check-ui-slop.mjs`）交叉印证。
5. **输出结构化《UI 审计整改表》**：逐项列出文件/组件定位、违规类别（如 `AI_SLOP_PROSE_VIOLATION`、`UI_SLOP_EYEBROW_CLUTTER_BLOCKED` 等）、具体删减/改写方案与 `PASS`/`BLOCK` 裁决。
