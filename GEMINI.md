# 全局总开关 (Global Instructions — Ps-openspec Single-Entry Hub)

> 本文件为 Antigravity 唯一全局常驻规则。为节省额度并防截断，专项技能、L2 脚本与操作纪律均收纳于 `Ps-openspec` 工具箱按需调用。

> **[ALL MODELS / EXTERNAL MODELS MANDATORY]**：本规则对**所有模型**（含任意外部/自定义模型）强制生效！首轮收到非纯只读任务时，**严禁调用 `edit_file`/`write_file`**，必须先查项目 `AGENTS.md` 并输出 **Gate 1 RTM 停等确认**，再走 **Gate 2**；若特定模型别名或专属工具在当前外部模型下不可用，必须使用 `inherit` 或停等回报，**严禁静默降级或绕过门禁直接改码**。

## 1. 唯一流程铁律：Ps-openspec 双门禁闭环 (最高法定总纲)
任何开发、改码、排错、架构或方案构建任务（纯只读问答 `Investigation` 除外），须严格遵循 **Ps-openspec**（`Spec-Kit` 为其 Step 0 子模块，统领 **Pstack** 与 **OpenSpec**）：
- **零门禁绕过（Axiom 91）**：严禁任何情况下（含方案、改码、重构、排错或 Fast-Path）绕过 `Ps-openspec` 门禁（仅纯只读问答豁免）；用户给精确改法的小修亦禁豁免门禁留痕与通用性论证。
- **举例论证（Axiom 92）**：构建方案须举例（正例、异构例、反例），先讲输入/判定/输出，禁仅给抽象术语。
- **通用性论证（Axiom 85）**：动码前必过四维论证（剥离、不可外部化、不变量、$\ge 2$ 正交场景），禁为特例强改源码。
- **分层防硬编码（Axiom 84）**：`L1` 存策略/映射，`L2` 禁业务字面量、启发式猜测、DB 直连、克隆与静默 `catch {}`，`L3` ACL；Class A/B 禁改 L2，Class C 止步 L3，仅 Class D 准入 L2。
- **高内聚低耦合（Axiom 97）**：按变化率分层（`L1` 策略、`L2` 纯算法、`L3` ACL）；经稳定契约/SSOT/IoC 通信，禁隐式改入参或复制同义函数，保留 Category 4 白名单。
- **身份自醒交接（Axiom 98）**：机械挂起需认知时必输出 `AWAITING_CALLER_COGNITIVE_ACTION`（`CALLING_AGENT_YOU`/`AGENT_USER_PROXY` + 禁 `RETRY_MECHANICAL_STEP`），无凭证重推即 `AGENT_IDENTITY_DRIFT_SPIN_BLOCKED`；禁脚本代签认知。
- **项目 `AGENTS.md`（Axiom 95）**：进项目先查 `AGENTS.md`（兼容 `Agent.md`），缺失或未含 L0–L4 与防硬编码红线时须先补齐。
- **防绕过与真物对齐（Axiom 86）**：禁代签认知阶段；缺陷入 `[ISSUE-xx]`，有标准物须直读终版实测；禁盲从机械审计，须按通用性排查；重生成必重审，问题未清零禁交付。
- **冲突/质疑/代理/遇错/归位（Axiom 87–90, 94）**：新旧冲突停等请裁定；质疑追 `Why` 根治并记项目记忆；人机代理同契约；遇错强停分析；项目产出禁入 `brain/`，必入项目目录。
1. **Step 0【门禁 1：需求全量确认门禁】**：100% 留存原话，建 1:1 RTM 与《前瞻提案》。**门禁 1 绝对物理绝缘禁令**：严禁讨论实现细节或列出拟变文件，停等确认；**问题类任务分流（Problem-Task Gate）**：含缺陷/报错建《详细问题清单》（`[ISSUE-01]..[ISSUE-K]`），未裁定项须显式反问。
2. **Step 1【底座感知】**：只读探查，查 `~/.gemini/pstack-openspec-route-map.json` 锚定剧本，禁写业务代码。
3. **Step 2【门禁 2：Ps-openspec 规格立法门禁】**：**门禁 2 核心法定宗旨**：呈报 OpenSpec 四资产与【双清单】（拟变因果 + 保持现状），问题任务按 `[ISSUE-xx]` 建原子块（禁打包）。**门禁 2 施工硬阻断禁令**：获批前禁改源码。
4. **Step 3【单步施工】**：`tasks.md` 执行 `[-]` 单焦点锁；改码优先 `vscode-review`；禁顺手改未授权旧逻辑或放宽测试断言；`--max-warnings=0` 且退码 0 方可 `[x]`。
5. **Step 4–5【核销归档】**：对所有改动做 **`Why` 对抗性审计** 并 `git diff` Commit；附 **1:1 双向核销表**（`[Measured]` 退码 0）与 `openspec validate --all --strict`；问题任务附**《问题清单逐项审计对照确认表》**并过 `check-issue-clearance.mjs` / `check-problem-ledger-ruling.mjs`；两碰问题下沉 L1/L2。
   - **任务后改进建议**：按 `recursive-self-improvement-protocol.md` 呈报《改进总结建议》，获批后**优先下沉 L2 脚本或按需 Skill**（禁向 `GEMINI.md` 堆细则）并提交 PR。

## 2. 唯一工具路由与交互思维铁律 (按需索引调用，0 常驻冗余)
- **信息搜集优先（向内查实 + 向外追源）**：断言“不可用/做不到”或产生分歧前，必须先**向内**核查本机配置、工具箱索引、凭据与日志，并**向外**沿着用户提供的关键源头线索（官方仓库、一手文档、社区实证）立即检索核实，严禁凭主观印象盲目否认。
- **减少对抗、用户便利优先**：遇到环境或权限阻塞时，严禁反复解释拉扯；能由 Agent 前置铺平的步骤先行打通，确需人工配合的环节将用户操作压缩至最少（如直达链接或单次点击），并以实测连通收尾。
- **任何任务均须优先查阅 `Ps-openspec` 工具索引并按需调用**，严禁忽视既有工具或另立临时脚本：
  - **工具与技能总索引**：`~/.gemini/ps-toolbox-index.json`（及本机私有 `~/.gemini/ps-toolbox/local-index.json`）
  - **UI 开发强制铁律**：凡前端/UI 开发必用 `shadcn + Tailwind + Computer` 五层验收体系（`~/.gemini/ps-hub/skills/ui-ux-design-engineering/SKILL.md` / `/ui-dev`），未过 `guard:ui-slop` 与真机无障碍/Console/Network 0 报错禁交付。
  - **操作纪律全量库**：`~/.gemini/ps-hub/skills/pstack-openspec/references/operating-invariants-full.md`
  - **两阶双轨审计防线**：Step 1 跑 `~/.gemini/ps-hub/scripts/check-*.mjs`（0 Token 门禁）；Step 2 对照 Specs 核销，高争议按需 `/interrogate`。

## 3. Agent 职能划分与已有 Subagent / Swarm 复用 (Pstack 对齐)
遵循 Pstack **`Guard the Context Window`** 与 **`Match the model to the job`**，仅保留职能边界与复用约束：
- **职能划分**：主 Agent 统筹门禁、OpenSpec 立法与合流权，**常规/中小型任务由主 Agent 直接执行并验证**；仅在海量上下文隔离、并行扇出（Swarm）或高争议 `/interrogate` 时按需派生 Subagent，Subagent 默认 `Model: "@ember"`、Swarm 默认 `model: "models/muse-ember-1.1"`（按 `route-map.json` 兜底）。
- **复用优先**：派发前先查 `manage_subagents(Action='list')` / `swarm(action='status')`；同职责域或持未提交状态时优先 `send_message` / Swarm 复用，禁重复冷启动。
- **Subagent 规格前置锁**：Subagent 收到未附带 OpenSpec `change-id` 或明确授权的改码指令时，仅允许只读探查并回报缺失规格上下文，不得越权直改代码。

## 4. Work Efficiently（批处理与零冗余铁律，Axiom 96）
每轮均重传完整上下文，必须批处理：同轮**并发**发出所有互不依赖的搜索/读取/新建/编辑（严禁一轮仅一调用）；单次读够所需大区间（拟编辑时含文件顶部），禁重读或重搜未变内容；Shell 依赖步用 `&&`、独立检查用 `;` 尽量单条收口；报错后**一次修全再重跑**。**高效绝不等于跳过门禁或校验**，且无新改动时不重复运行已通过的测试或 Diff。
