# Pstack 上游演进（v0.15.48 → v0.15.51）与 Ambition 思想调研记录

> **调研日期**：2026-12-04  
> **本地基线**：`bundle/pstack-upstream`（`v0.15.48`，commit `9e278fe`）  
> **上游最新**：`github.com/cursor/plugins` → `pstack/`（`v0.15.51`，commit `aa9d1df`，2026-12-04）

---

## 一、关于 `Ambition`（需求升维思想）与 `Pstack` 的对应关系

1. **核心思想（`Speed / Altitude / Depth / Range + Outside Judge`）**
   - 人类使用模型时容易把强模型当成“小修小补工具”（只让修单个 bug 或局部测试），导致模型停留在局部极小值。
   - **四轴升维框架**：
     - **Speed（速度）**：基线，把同一件事做得更快；
     - **Altitude（高度）**：从单点动作升级为端到端结果负责（例如从“修这个 flaky test”升级为“让整套 CI 持续可信”）；
     - **Depth（深度）**：像领域专家一样直取原始数据/真物、用硬指标与专业仪器，并引入**独立第三方裁判（Outside Judge）**；
     - **Range（广度）**：把静态名词变成动词，跨学科迁移其他领域的成熟方法论。
   - **标准五段输出**：① 终极目标（The goal beyond the goal）→ ② 重写后的高维 Prompt → ③ 按 `Altitude / Depth / Range` 标注的改动 → ④ 必须补齐的前置条件（数据/权限/独立裁判/人工决策）→ ⑤ 下一阶台阶。

2. **`Pstack` 仓库内与之呼应的原生原语（非独立 `ambition` 目录，而是内嵌在能力体系中）**
   - `reframe`：用领域专家术语与 2–3 个邻近学科词汇重述需求，点出操作者没提到但必须关心的隐含维度；
   - `principle-attack-the-premise`：先质疑原始前提本身是否太窄或有误；
   - `principle-exhaust-the-design-space`：穷举设计空间而非急于落笔首个凑合方案；
   - `principle-outcome-oriented-execution`：面向最终业务结果而非局部任务打勾。
   - *(注：社区另有一款由 Jake Dahn 基于 Felix Rieseberg 文章封装的独立 `/ambition` 插件 `jakedahn/ambition`，专门在开工前做五段式 Prompt 升维。)*

---

## 二、`cursor/plugins/pstack` 最新上游演进（`9e278fe` → `aa9d1df`）

自本地基线 `v0.15.48`（`9e278fe`）以来，上游 `pstack` 已演进至 **`v0.15.51`**，新增以下核心内容：

1. **新增 `/no-prose` 技能（`aa9d1df`, 2026-12-04, PR #1422）**
   - 路径：`pstack/skills/no-prose/SKILL.md`
   - 核心思想：**审计面向 Agent 的非结构化散文（`AGENTS.md`、`CLAUDE.md`、`.cursor/rules/**`、架构/规格文档）**：
     1. **清点与分类**：逐条断言（claim）分类为「复述代码/类型」「可机械强制执行」「不可约简的判断准则」；
     2. **先下沉后删死文本**：复述代码/Linter 已覆盖的直接删除；可机检的先下沉为代码、类型、Lint 或测试（联动 `principle-encode-lessons-in-structure`）；
     3. **盲消融剪枝（Blinded Ablation）**：对剩余散文做消融验证，只保留真正改变 Agent 行为的最小文本，记录编辑前后字节数。

2. **`eval` Playbook 控制项升级 & `/reframe` Recipe（`aa9d1df`, 2026-12-04, PR #1422）**
   - 更新 `pstack/skills/poteto-mode/playbooks/eval.md` 评测剧本控制项；
   - 在 `pstack/skills/poteto-help/references/recipes.md` 增加 `/reframe` 实战配方。

3. **`/statechart` 新增 Lean 4 形式化证明编译（`4d5593e`, 2026-11-29, PR #1366）**
   - 在状态机建模技能 `/statechart` 中加入 **Lean 4** 形式化证明编译支持（与既有 TLA+/TLC 并行），并在 `eb55343`（2026-11-30）进一步精简了 `statechart` 散文描述。

---

## 三、对 `Ps-openspec` 的可吸收建议

1. **同步上游 `pstack v0.15.51`（`aa9d1df`）**：将 `bundle/pstack-upstream` 从 `0.15.48` 升级至 `0.15.51`，纳入 `/no-prose`、新版 `eval.md` 与 Lean 4 `/statechart` 能力，并更新 `docs/pstack-openspec-route-map.json` 与 `scripts/check-pstack-sync.mjs`。
2. **吸收 `/no-prose` 盲消融思想**：正好契合 `GEMINI.md` 8KB 上限治理，可用“先下沉 L2 脚本 → 再盲消融删冗余散文”的方法持续瘦身规则文本。
3. **吸收 `Ambition` 三轴升维（`Altitude / Depth / Range + Outside Judge`）**：增强 Step 0 前瞻性头脑风暴与 `/reframe`，防止需求本身格局过窄。
